"use client";
import { Fragment, useEffect, useState } from "react";
import { AuthUser, getToken } from "@/lib/auth";
import type { ClientUser, ClientWithUsers } from "@/lib/clients";
import MessagesPanel from "./MessagesPanel";
import { Plus, Building2, ShieldCheck, Loader2, AlertCircle, UserPlus, KeyRound, Trash2, CheckCircle, X, type LucideIcon } from "lucide-react";

interface Login {
  client: ClientWithUsers;
  name: string;
  email: string;
}

/** What the admin is about to remove: a whole client, or one of its additional users. */
interface Removal {
  client: ClientWithUsers;
  user?: ClientUser;
}

export default function AdminDashboard({
  user,
  sessionWarning,
}: {
  user: AuthUser;
  sessionWarning: boolean;
}) {
  const [clients, setClients] = useState<ClientWithUsers[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [addingUserTo, setAddingUserTo] = useState<ClientWithUsers | null>(null);
  const [resetting, setResetting] = useState<Login | null>(null);
  const [removing, setRemoving] = useState<Removal | null>(null);
  const [notice, setNotice] = useState("");

  async function loadClients() {
    setLoadingList(true);
    setListError("");
    try {
      const token = getToken();
      const res = await fetch("/api/clients", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load clients");
      setClients(data.clients);
    } catch (err) {
      setListError(err instanceof Error ? err.message : "Failed to load clients");
    } finally {
      setLoadingList(false);
    }
  }

  useEffect(() => {
    loadClients();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {sessionWarning && (
        <div className="mb-6 bg-amber-50 border border-amber-300 rounded-lg px-4 py-3 flex items-center gap-3">
          <AlertCircle size={16} className="text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <strong>Session expiring soon.</strong> You will be signed out in less than 5 minutes. Save your
            work.
          </p>
        </div>
      )}

      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user.name.split(",")[0]}</h1>
          <p className="text-slate-500 text-sm mt-1">
            {user.organization} &nbsp;·&nbsp;
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={12} /> Platform Admin
            </span>
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg transition-colors shadow"
        >
          <Plus size={16} /> Add Client
        </button>
      </div>

      <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex items-start gap-3">
        <ShieldCheck size={15} className="text-blue-600 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-blue-800">
          <strong>Admin View:</strong> Provision new hospital and carrier client organizations. Use{" "}
          <strong>Add user</strong> to give more people at the same organization their own login.
        </p>
      </div>

      <div role="status">
        {notice && (
          <p className="mb-6 bg-green-50 border border-green-200 text-green-800 text-sm rounded-lg px-4 py-3 flex items-center gap-2">
            <CheckCircle size={15} className="flex-shrink-0" /> {notice}
          </p>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Client Organizations</h2>
          <span className="text-xs text-slate-400">{clients.length} total</span>
        </div>

        {loadingList ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="animate-spin text-blue-600" size={24} />
          </div>
        ) : listError ? (
          <div className="px-6 py-6 text-sm text-red-600 flex items-center gap-2">
            <AlertCircle size={14} /> {listError}
          </div>
        ) : clients.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-500">
            No client organizations yet. Click &ldquo;Add Client&rdquo; to create one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase tracking-wide">
                <tr>
                  <th className="px-6 py-3 text-left">Organization</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Users</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Added</th>
                  <th className="px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clients.map((c) => (
                  <Fragment key={c.id}>
                    <tr>
                      <td className="px-6 py-4 font-medium text-slate-800">{c.organizationName}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                          {c.orgType === "hospital" ? <Building2 size={11} /> : <ShieldCheck size={11} />}
                          {c.orgType === "hospital" ? "Hospital" : "Carrier"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {c.contactName} <span className="text-xs text-slate-400">(primary)</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-mono text-xs">{c.contactEmail}</td>
                      <td className="px-6 py-4 text-slate-500">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-4">
                          <RowAction
                            icon={UserPlus}
                            label="Add user"
                            target={`to ${c.organizationName}`}
                            onClick={() => setAddingUserTo(c)}
                          />
                          <RowAction
                            icon={KeyRound}
                            label="Reset password"
                            target={`for ${c.contactName}`}
                            onClick={() => setResetting({ client: c, name: c.contactName, email: c.contactEmail })}
                          />
                          <RowAction
                            danger
                            icon={Trash2}
                            label="Remove client"
                            target={c.organizationName}
                            onClick={() => setRemoving({ client: c })}
                          />
                        </div>
                      </td>
                    </tr>
                    {c.users.map((u) => (
                      <tr key={u.email}>
                        <td colSpan={2} />
                        <td className="px-6 py-3 text-slate-700">{u.name}</td>
                        <td className="px-6 py-3 text-slate-500 font-mono text-xs">{u.email}</td>
                        <td className="px-6 py-3 text-slate-500">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-3">
                          <div className="flex justify-end gap-4">
                            <RowAction
                              icon={KeyRound}
                              label="Reset password"
                              target={`for ${u.name}`}
                              onClick={() => setResetting({ client: c, name: u.name, email: u.email })}
                            />
                            <RowAction
                              danger
                              icon={Trash2}
                              label="Remove user"
                              target={u.name}
                              onClick={() => setRemoving({ client: c, user: u })}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <MessagesPanel />

      {modalOpen && (
        <AddClientModal
          onClose={() => setModalOpen(false)}
          onCreated={(client) => {
            setClients((prev) => [client, ...prev]);
            setModalOpen(false);
          }}
        />
      )}

      {addingUserTo && (
        <AddUserModal
          client={addingUserTo}
          onClose={() => setAddingUserTo(null)}
          onCreated={(user) => {
            setClients((prev) =>
              prev.map((c) => (c.id === addingUserTo.id ? { ...c, users: [...c.users, user] } : c)),
            );
            setAddingUserTo(null);
          }}
        />
      )}

      {resetting && (
        <ResetPasswordModal
          login={resetting}
          onClose={() => setResetting(null)}
          onReset={() => {
            setNotice(`Password changed for ${resetting.name}. Their old password no longer works.`);
            setResetting(null);
          }}
        />
      )}

      {removing && (
        <RemoveModal
          removal={removing}
          onClose={() => setRemoving(null)}
          onRemoved={() => {
            const { client, user } = removing;
            setClients((prev) =>
              user
                ? prev.map((c) =>
                    c.id === client.id ? { ...c, users: c.users.filter((u) => u.email !== user.email) } : c,
                  )
                : prev.filter((c) => c.id !== client.id),
            );
            setNotice(`${user?.name ?? client.organizationName} was removed.`);
            setRemoving(null);
          }}
        />
      )}
    </div>
  );
}

const inputClass =
  "w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

function RowAction({
  icon: Icon,
  label,
  target,
  danger,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  /** Completes the label for screen readers, e.g. "for Sarah Chen". */
  target: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={`${label} ${target}`}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium ${
        danger ? "text-red-600 hover:text-red-700" : "text-blue-700 hover:text-blue-800"
      }`}
    >
      <Icon size={14} /> {label}
    </button>
  );
}

function AddClientModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (c: ClientWithUsers) => void;
}) {
  const [organizationName, setOrganizationName] = useState("");
  const [orgType, setOrgType] = useState<"hospital" | "carrier">("hospital");

  return (
    <LoginModal
      title="Add Client"
      nameLabel="Primary contact name"
      submitLabel="Create client account"
      onClose={onClose}
      onSubmit={async ({ name, email, password }) => {
        const data = await sendAsAdmin("POST", "/api/clients", {
          organizationName,
          orgType,
          contactName: name,
          contactEmail: email,
          password,
        });
        onCreated(data.client);
      }}
    >
      <div>
        <label htmlFor="org-name" className={labelClass}>
          Organization name
        </label>
        <input
          id="org-name"
          required
          value={organizationName}
          onChange={(e) => setOrganizationName(e.target.value)}
          className={inputClass}
          placeholder="Metro General Hospital"
        />
      </div>

      <div>
        <span className={labelClass}>Organization type</span>
        <div className="flex gap-2">
          {(["hospital", "carrier"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={orgType === t}
              onClick={() => setOrgType(t)}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                orgType === t
                  ? "bg-blue-700 border-blue-700 text-white"
                  : "border-slate-300 text-slate-600 hover:border-blue-300"
              }`}
            >
              {t === "hospital" ? "Hospital" : "Carrier"}
            </button>
          ))}
        </div>
      </div>
    </LoginModal>
  );
}

function AddUserModal({
  client,
  onClose,
  onCreated,
}: {
  client: ClientWithUsers;
  onClose: () => void;
  onCreated: (user: ClientUser) => void;
}) {
  return (
    <LoginModal
      title={`Add user to ${client.organizationName}`}
      nameLabel="Name"
      submitLabel="Add user"
      onClose={onClose}
      onSubmit={async (login) =>
        onCreated((await sendAsAdmin("POST", `/api/clients/${client.id}/users`, login)).user)
      }
    />
  );
}

function ResetPasswordModal({
  login,
  onClose,
  onReset,
}: {
  login: Login;
  onClose: () => void;
  onReset: () => void;
}) {
  const [password, setPassword] = useState("");

  return (
    <FormModal
      title={`Reset password for ${login.name}`}
      submitLabel="Reset password"
      submitIcon={KeyRound}
      onClose={onClose}
      onSubmit={async () => {
        await sendAsAdmin("PATCH", `/api/clients/${login.client.id}/users`, { email: login.email, password });
        onReset();
      }}
    >
      <p className="text-sm text-slate-600 break-words">
        This replaces the password for <strong>{login.email}</strong>. If they are signed in now, they will have to
        sign in again.
      </p>
      <PasswordField label="New password" value={password} onChange={setPassword} />
    </FormModal>
  );
}

function RemoveModal({
  removal: { client, user },
  onClose,
  onRemoved,
}: {
  removal: Removal;
  onClose: () => void;
  onRemoved: () => void;
}) {
  const logins = client.users.length + 1;

  return (
    <FormModal
      danger
      title={`Remove ${user?.name ?? client.organizationName}?`}
      submitLabel={user ? "Remove user" : "Remove client"}
      submitIcon={Trash2}
      onClose={onClose}
      onSubmit={async () => {
        if (user) await sendAsAdmin("DELETE", `/api/clients/${client.id}/users`, { email: user.email });
        else await sendAsAdmin("DELETE", `/api/clients/${client.id}`);
        onRemoved();
      }}
    >
      <p className="text-sm text-slate-600 break-words">
        {user ? (
          <>
            <strong>{user.email}</strong> will no longer be able to sign in. Other people at{" "}
            {client.organizationName} are not affected.
          </>
        ) : (
          <>
            This removes the organization and{" "}
            <strong>{logins === 1 ? "its 1 login" : `all ${logins} of its logins`}</strong>. Nobody at{" "}
            {client.organizationName} will be able to sign in.
          </>
        )}{" "}
        This can&rsquo;t be undone.
      </p>
    </FormModal>
  );
}

async function sendAsAdmin(method: "POST" | "PATCH" | "DELETE", path: string, body?: object) {
  const res = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

/** Form for a new login (name, email, password); children are extra fields shown first. */
function LoginModal({
  title,
  nameLabel,
  submitLabel,
  children,
  onClose,
  onSubmit,
}: {
  title: string;
  nameLabel: string;
  submitLabel: string;
  children?: React.ReactNode;
  onClose: () => void;
  onSubmit: (login: { name: string; email: string; password: string }) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <FormModal
      title={title}
      submitLabel={submitLabel}
      submitIcon={Plus}
      onClose={onClose}
      onSubmit={() => onSubmit({ name, email, password })}
    >
      {children}

      <div>
        <label htmlFor="login-name" className={labelClass}>
          {nameLabel}
        </label>
        <input
          id="login-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
          placeholder="Sarah Chen, RN CCM"
        />
      </div>

      <div>
        <label htmlFor="login-email" className={labelClass}>
          Email
        </label>
        <input
          id="login-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          placeholder="contact@hospital.org"
        />
      </div>

      <PasswordField label="Temporary password" value={password} onChange={setPassword} />
    </FormModal>
  );
}

function PasswordField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor="login-password" className={labelClass}>
        {label}
      </label>
      <input
        id="login-password"
        type="text"
        required
        minLength={8}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} font-mono`}
        placeholder="At least 8 characters"
      />
      <p className="text-xs text-slate-400 mt-1">Share this with them securely. The app does not email it.</p>
    </div>
  );
}

/** Dialog that submits, shows what went wrong, and stays open until the caller closes it. */
function FormModal({
  title,
  submitLabel,
  submitIcon: SubmitIcon,
  danger,
  children,
  onClose,
  onSubmit,
}: {
  title: string;
  submitLabel: string;
  submitIcon: LucideIcon;
  danger?: boolean;
  children: React.ReactNode;
  onClose: () => void;
  onSubmit: () => Promise<void>;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await onSubmit();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2.5 rounded-lg"
            >
              <AlertCircle size={14} className="flex-shrink-0" /> {error}
            </div>
          )}

          {children}

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-3 disabled:opacity-70 text-white font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 ${
              danger ? "bg-red-600 hover:bg-red-700" : "bg-blue-700 hover:bg-blue-800"
            }`}
          >
            {submitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <SubmitIcon size={15} />
            )}
            {submitting ? "Saving…" : submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}
