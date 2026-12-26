"use client";
import { Fragment, useEffect, useState } from "react";
import { AuthUser, getToken } from "@/lib/auth";
import type { ClientUser, ClientWithUsers } from "@/lib/clients";
import MessagesPanel from "./MessagesPanel";
import { Plus, Building2, ShieldCheck, Loader2, AlertCircle, UserPlus, X } from "lucide-react";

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
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setAddingUserTo(c)}
                          aria-label={`Add user to ${c.organizationName}`}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-blue-700 hover:text-blue-800"
                        >
                          <UserPlus size={14} /> Add user
                        </button>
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
                        <td />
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
    </div>
  );
}

const inputClass =
  "w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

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
        const data = await postAsAdmin("/api/clients", {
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
        onCreated((await postAsAdmin(`/api/clients/${client.id}/users`, login)).user)
      }
    />
  );
}

async function postAsAdmin(path: string, body: object) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
    body: JSON.stringify(body),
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
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await onSubmit({ name, email, password });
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
        className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2.5 rounded-lg">
              <AlertCircle size={14} className="flex-shrink-0" /> {error}
            </div>
          )}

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

          <div>
            <label htmlFor="login-password" className={labelClass}>
              Temporary password
            </label>
            <input
              id="login-password"
              type="text"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} font-mono`}
              placeholder="At least 8 characters"
            />
            <p className="text-xs text-slate-400 mt-1">
              Share this with them securely. The app does not email it.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-blue-700 hover:bg-blue-800 disabled:opacity-70 text-white font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
          >
            {submitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Plus size={15} />
            )}
            {submitting ? "Creating…" : submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}
