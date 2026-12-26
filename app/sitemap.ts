import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const paths = [
  "",
  "/about",
  "/features",
  "/solution",
  "/for-hospital",
  "/insurance-companies",
  "/pricing",
  "/get-started",
  "/contact",
  "/privacy-policy",
  "/terms-and-condition",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
