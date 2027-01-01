"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type LeadRow = {
  id: string;
  source: "lead" | "legacy-brochure";
  formType: string;
  name: string;
  email: string;
  phone: string;
  data: Record<string, string>;
  read: boolean;
  createdAt: string;
};

const TYPES: { id: string; label: string }[] = [
  { id: "all", label: "All" },
  { id: "contact", label: "Contact" },
  { id: "partner", label: "Partner / Host" },
  { id: "interior", label: "Interior" },
  { id: "brochure", label: "Brochure downloads" },
];

const TYPE_LABEL: Record<string, string> = {
  contact: "Contact",
  partner: "Partner / Host",
  interior: "Interior",
  brochure: "Brochure",
};

const TYPE_STYLE: Record<string, string> = {
  contact: "bg-sky-50 text-sky-700 ring-sky-200",
  partner: "bg-amber-50 text-amber-700 ring-amber-200",
  interior: "bg-violet-50 text-violet-700 ring-violet-200",
  brochure: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

/** Friendly names for the form fields. Anything else is shown with its key tidied up. */
const FIELD_LABEL: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  message: "Message",
  location: "Location",
  scale: "Project scale",
  timeline: "Timeline",
  service: "Service",
  details: "Project details",
  stayTitle: "Property",
  stayId: "Property ID",
  travelDates: "Travel dates",
  brochureUrl: "Brochure",
};

function fieldLabel(key: string) {
  return FIELD_LABEL[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** One-line summary of what the lead is about, for the table. */
function subject(l: LeadRow) {
  const d = l.data;
  if (l.formType === "brochure") return d.stayTitle || "Property brochure";
  if (l.formType === "partner") return d.location ? `Property in ${d.location}` : "Partner enquiry";
  if (l.formType === "interior") return [d.service, d.location].filter(Boolean).join(" · ") || "Interior enquiry";
  return d.message || "Contact enquiry";
}

function toCsv(rows: LeadRow[]) {
  const keys = Array.from(
    new Set(rows.flatMap((r) => Object.keys(r.data)).filter((k) => !["name", "email", "phone"].includes(k)))
  );
  const head = ["Date", "Form", "Name", "Email", "Phone", ...keys.map(fieldLabel)];
  const esc = (v: string) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [formatDate(r.createdAt), TYPE_LABEL[r.formType] || r.formType, r.name, r.email, r.phone, ...keys.map((k) => r.data[k] || "")]
      .map(esc)
      .join(",")
  );
  return [head.map(esc).join(","), ...lines].join("\r\n");
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [type, setType] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load leads");
      setLeads(json.leads);
    } catch (e: any) {
      setError(e.message || "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads.length };
    for (const l of leads) c[l.formType] = (c[l.formType] || 0) + 1;
    return c;
  }, [leads]);
  const unread = leads.filter((l) => !l.read).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter(
      (l) =>
        (type === "all" || l.formType === type) &&
        (!q || [l.name, l.email, l.phone, ...Object.values(l.data)].join(" ").toLowerCase().includes(q))
    );
  }, [leads, type, query]);

  async function setRead(ids: string[], read: boolean) {
    const own = ids.filter((id) => leads.find((l) => l.id === id)?.source === "lead");
    if (!own.length) return;
    setLeads((all) => all.map((l) => (own.includes(l.id) ? { ...l, read } : l)));
    await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: own, read }),
    }).catch(() => {});
  }

  function toggle(l: LeadRow) {
    const opening = openId !== l.id;
    setOpenId(opening ? l.id : null);
    if (opening && !l.read) setRead([l.id], true);
  }

  async function remove(l: LeadRow) {
    if (!window.confirm(`Delete the lead from ${l.name}? This cannot be undone.`)) return;
    const res = await fetch("/api/admin/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: l.id, source: l.source }),
    });
    if (res.ok) {
      setLeads((all) => all.filter((x) => x.id !== l.id));
      setOpenId(null);
    } else {
      window.alert("Could not delete this lead. Please try again.");
    }
  }

  function exportCsv() {
    const blob = new Blob(["﻿" + toCsv(visible)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `pink-papaya-leads-${type}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div>
      <AdminPageHeader
        title="Leads"
        description={`Every enquiry sent from the website's forms${unread ? ` · ${unread} new` : ""}`}
        actions={
          <>
            <Button variant="outline" onClick={load} disabled={loading}>
              Refresh
            </Button>
            <Button onClick={exportCsv} disabled={!visible.length}>
              Export CSV
            </Button>
          </>
        }
      />

      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-5">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setType(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-bricolage border transition-colors cursor-pointer ${
                type === t.id
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400"
              }`}
            >
              {t.label} <span className="opacity-60">{counts[t.id] || 0}</span>
            </button>
          ))}
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, email, phone, property…"
          className="lg:ml-auto lg:max-w-xs bg-white"
        />
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="rounded-2xl border border-neutral-200 bg-white overflow-hidden">
        {loading ? (
          <p className="px-5 py-10 text-center text-sm text-neutral-500">Loading leads…</p>
        ) : !visible.length ? (
          <p className="px-5 py-10 text-center text-sm text-neutral-500">
            {leads.length ? "No leads match this filter." : "No leads yet. New form submissions will appear here."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-bricolage">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-left text-xs uppercase tracking-wide text-neutral-500">
                  <th className="px-5 py-3 font-medium">Received</th>
                  <th className="px-5 py-3 font-medium">Form</th>
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Contact</th>
                  <th className="px-5 py-3 font-medium">About</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((l) => {
                  const open = openId === l.id;
                  return (
                    <Fragment key={l.id}>
                      <tr
                        onClick={() => toggle(l)}
                        className={`border-b border-neutral-100 cursor-pointer transition-colors ${
                          open ? "bg-neutral-50" : "hover:bg-neutral-50"
                        } ${l.read ? "" : "font-semibold"}`}
                      >
                        <td className="px-5 py-3 whitespace-nowrap text-neutral-600">
                          {!l.read && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-rose-500 align-middle" />}
                          {formatDate(l.createdAt)}
                        </td>
                        <td className="px-5 py-3">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs ring-1 ${TYPE_STYLE[l.formType] || "bg-neutral-50 text-neutral-600 ring-neutral-200"}`}>
                            {TYPE_LABEL[l.formType] || l.formType}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-neutral-900">{l.name}</td>
                        <td className="px-5 py-3 text-neutral-600">
                          <div>{l.email}</div>
                          {l.phone && <div className="text-neutral-400">{l.phone}</div>}
                        </td>
                        <td className="px-5 py-3 text-neutral-600 max-w-[320px] truncate">{subject(l)}</td>
                      </tr>
                      {open && (
                        <tr className="border-b border-neutral-200 bg-neutral-50">
                          <td colSpan={5} className="px-5 pb-5 pt-1">
                            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 rounded-xl bg-white border border-neutral-200 p-5">
                              {Object.entries({ name: l.name, email: l.email, phone: l.phone, ...l.data })
                                .filter(([, v]) => v)
                                .map(([k, v]) => (
                                  <div key={k} className={k === "message" || k === "details" ? "sm:col-span-2" : ""}>
                                    <dt className="text-xs uppercase tracking-wide text-neutral-400">{fieldLabel(k)}</dt>
                                    <dd className="mt-0.5 text-neutral-800 whitespace-pre-wrap break-words font-normal">
                                      {k === "email" ? (
                                        <a href={`mailto:${v}`} className="text-rose-600 hover:underline">{v}</a>
                                      ) : k === "phone" ? (
                                        <a href={`tel:${String(v).replace(/[^\d+]/g, "")}`} className="text-rose-600 hover:underline">{v}</a>
                                      ) : (
                                        v
                                      )}
                                    </dd>
                                  </div>
                                ))}
                            </dl>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {l.phone && (
                                <Button asChild variant="outline" size="sm">
                                  <a
                                    href={`https://wa.me/${l.phone.replace(/[^\d]/g, "").replace(/^(\d{10})$/, "91$1")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    WhatsApp
                                  </a>
                                </Button>
                              )}
                              <Button asChild variant="outline" size="sm">
                                <a href={`mailto:${l.email}`}>Reply by email</a>
                              </Button>
                              {l.source === "lead" && (
                                <Button variant="outline" size="sm" onClick={() => setRead([l.id], false)}>
                                  Mark as new
                                </Button>
                              )}
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700" onClick={() => remove(l)}>
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
