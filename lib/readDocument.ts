// Reads the text of an uploaded document in the browser. The file itself is never
// sent to the server.

export const ACCEPTED_FILES = ".pdf,.docx,.txt";
const MAX_FILE_BYTES = 25 * 1024 * 1024;
// A scanned fax page often has one line of real text, the sender stamp.
const SPARSE_PAGE_LENGTH = 100;

export interface DocumentText {
  text: string;
  /** Something the reviewer must know about, such as pages that could not be read. */
  warning?: string;
}

/** An error whose message is written for the person uploading the file. */
export class DocumentError extends Error {}

export async function readDocument(file: File): Promise<DocumentText> {
  if (file.size > MAX_FILE_BYTES) throw new DocumentError("This file is over 25 MB. Please split it into smaller files.");

  const extension = file.name.split(".").pop()?.toLowerCase();
  let result: DocumentText;
  try {
    if (extension === "pdf") result = await readPdf(file);
    else if (extension === "docx") result = await readDocx(file);
    else if (extension === "txt") result = { text: tidy(await file.text()) };
    else if (extension === "doc") {
      throw new DocumentError("This is an older Word file (.doc). Open it in Word and save it as .docx or PDF, then upload that.");
    } else throw new DocumentError("Please upload a PDF, Word (.docx) or text file.");
  } catch (err) {
    if (err instanceof DocumentError) throw err;
    if (err instanceof Error && err.name === "PasswordException") {
      throw new DocumentError("This PDF is password protected. Save a copy without the password, then upload that.");
    }
    throw new DocumentError("This file could not be read. It may be damaged or password protected.");
  }

  if (!result.text) {
    throw new DocumentError(
      extension === "pdf"
        ? "No text found. This PDF looks like a scan or photo, which can't be read yet."
        : "No text found in this file.",
    );
  }
  return result;
}

function tidy(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function readPdf(file: File): Promise<DocumentText> {
  const { getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()));
  try {
    const pages: string[] = [];
    const sparse: number[] = [];

    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const { items } = await page.getTextContent();
      const printed = items.map((item) => ("str" in item ? item.str + (item.hasEOL ? "\n" : "") : "")).join("");

      // Values typed into a fillable form are not part of the page's own text.
      const fields = (await page.getAnnotations())
        .filter((a) => a.subtype === "Widget" && a.fieldValue && a.fieldValue !== "Off")
        .map((a) => `${a.alternativeText || a.fieldName}: ${a.fieldValue}`);

      const text = tidy([printed, ...fields].join("\n"));
      if (text) pages.push(text);
      if (text.length < SPARSE_PAGE_LENGTH) sparse.push(number);
      page.cleanup();
    }

    return {
      text: pages.join("\n\n"),
      warning: sparse.length
        ? `Added, but little or no text was found on page ${sparse.join(", ")} of ${pdf.numPages}. Scanned pages and pictures can't be read, so check these.`
        : undefined,
    };
  } finally {
    await pdf.loadingTask.destroy();
  }
}

async function readDocx(file: File): Promise<DocumentText> {
  const { strFromU8, unzipSync } = await import("fflate");
  const parts = unzipSync(new Uint8Array(await file.arrayBuffer()), {
    filter: (part) => /^word\/(document|header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(part.name),
  });
  const read = (name: string) => tidy(wordText(new DOMParser().parseFromString(strFromU8(parts[name]), "text/xml")));
  if (!parts["word/document.xml"]) throw new DocumentError("This doesn't look like a Word document.");

  // Headers often carry the patient's name and record number. Each section can
  // repeat the same one, so keep one copy.
  const named = (prefix: string) => Object.keys(parts).filter((n) => n.startsWith(`word/${prefix}`)).sort();
  const sections = [...named("header"), "word/document.xml", ...named("footnotes"), ...named("endnotes"), ...named("footer")];
  const hasPictures = /<(a:blip|v:imagedata)\b/.test(strFromU8(parts["word/document.xml"]));
  return {
    text: [...new Set(sections.map(read))].filter(Boolean).join("\n\n"),
    warning: hasPictures ? "Added, but it contains pictures. Any text inside a picture was not read." : undefined,
  };
}

/** Text of a WordprocessingML node, one line per paragraph and one per table row. */
function wordText(node: Node): string {
  const children = () => Array.from(node.childNodes, wordText);
  switch (node.nodeName) {
    case "w:t":
      return node.textContent ?? "";
    case "w:tab":
      // Also used inside w:pPr to define tab stops, which is skipped below.
      return "\t";
    case "w:br":
    case "w:cr":
      return "\n";
    case "w:noBreakHyphen":
      return "-";
    case "w:p":
      return children().join("") + "\n";
    case "w:tc":
      return children().join("").trim().replace(/\s*\n\s*/g, " / ");
    case "w:tr":
      // Blank cells stay so values keep lining up with their column.
      return Array.from(node.childNodes).filter((n) => n.nodeName === "w:tc").map(wordText).join(" | ") + "\n";
    case "w:pPr":
    case "w:instrText":
    case "mc:Fallback": // A second copy of the content for older versions of Word.
      return "";
    default:
      return children().join("");
  }
}
