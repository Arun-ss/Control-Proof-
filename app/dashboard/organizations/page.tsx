"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Eye, Pencil, Trash2, Building2, X } from "lucide-react";
import { useAppData } from "@/lib/data-context";
import { Organization, Sector } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import Drawer from "@/components/Drawer";
import { formatDate } from "@/lib/utils";

const sectors: Sector[] = [
  "Financial Services",
  "Healthcare",
  "Education & Research",
  "Logistics & Transportation",
  "Technology",
  "Government",
  "Retail & E-commerce",
  "Energy & Utilities",
];

export default function OrganizationsPage() {
  const { organizations: orgs, addOrganization, removeOrganization } = useAppData();
  const [query, setQuery] = useState("");
  const [sectorFilter, setSectorFilter] = useState<Sector | "All">("All");
  const [addOpen, setAddOpen] = useState(false);
  const [viewing, setViewing] = useState<Organization | null>(null);
  const [deleting, setDeleting] = useState<Organization | null>(null);
  const [form, setForm] = useState({ name: "", sector: sectors[0], location: "" });
  const [errors, setErrors] = useState<{ name?: string; location?: string }>({});

  const filtered = useMemo(() => {
    return orgs.filter((o) => {
      const matchesQuery = o.name.toLowerCase().includes(query.toLowerCase());
      const matchesSector = sectorFilter === "All" || o.sector === sectorFilter;
      return matchesQuery && matchesSector;
    });
  }, [orgs, query, sectorFilter]);

  function handleAdd() {
    const nextErrors: typeof errors = {};
    if (!form.name.trim()) nextErrors.name = "Organization name is required.";
    if (!form.location.trim()) nextErrors.location = "Location is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    addOrganization({ name: form.name.trim(), sector: form.sector, location: form.location.trim() });
    setForm({ name: "", sector: sectors[0], location: "" });
    setAddOpen(false);
  }

  function handleDelete() {
    if (!deleting) return;
    removeOrganization(deleting.id);
    setDeleting(null);
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 rounded-md border border-white/[0.07] bg-[#0E0F12] px-3 h-9 w-full sm:w-72 focus-within:border-white/[0.15] transition-colors">
          <Search className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search organizations…"
            className="w-full bg-transparent text-[12.5px] text-zinc-200 placeholder:text-zinc-600 outline-none"
          />
        </div>

        <select
          value={sectorFilter}
          onChange={(e) => setSectorFilter(e.target.value as Sector | "All")}
          className="h-9 rounded-md border border-white/[0.07] bg-[#0E0F12] px-3 text-[12.5px] text-zinc-300 outline-none focus:border-white/[0.15] transition-colors"
        >
          <option value="All">All sectors</option>
          {sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button
          onClick={() => setAddOpen(true)}
          className="sm:ml-auto flex items-center justify-center gap-1.5 rounded-md bg-zinc-100 hover:bg-white px-3.5 h-9 text-[12.5px] font-medium text-zinc-900 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Organization
        </button>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-white/[0.07] bg-[#0E0F12]">
        {filtered.length === 0 ? (
          <EmptyState query={query} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Organization", "Sector", "Location", "Status", "Joined", "Contributions", ""].map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-4 py-2.5 text-[10.5px] font-medium uppercase tracking-wider text-zinc-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.025] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.06] border border-white/[0.08] text-zinc-400">
                          <Building2 className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-[13px] font-medium text-zinc-200">{o.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12.5px] text-zinc-400">{o.sector}</td>
                    <td className="px-4 py-3 text-[12.5px] text-zinc-400">{o.location}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-4 py-3 text-[12.5px] text-zinc-500">{formatDate(o.joined)}</td>
                    <td className="px-4 py-3 text-[12.5px] text-zinc-300">{o.contributions}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <IconButton label="View" onClick={() => setViewing(o)} icon={Eye} />
                        <IconButton label="Edit" onClick={() => setViewing(o)} icon={Pencil} />
                        <IconButton label="Delete" onClick={() => setDeleting(o)} icon={Trash2} danger />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Organization modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Organization"
        description="New organizations enter with Pending status until verified."
        footer={
          <>
            <button
              onClick={() => setAddOpen(false)}
              className="rounded-md border border-white/[0.08] px-3.5 h-9 text-[12.5px] text-zinc-300 hover:bg-white/[0.05] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              className="rounded-md bg-zinc-100 hover:bg-white px-3.5 h-9 text-[12.5px] font-medium text-zinc-900 transition-colors"
            >
              Add Organization
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Organization Name" error={errors.name}>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. Silverline Financial"
              className="w-full rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-9 text-[12.5px] text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-white/[0.2] transition-colors"
            />
          </Field>
          <Field label="Sector">
            <select
              value={form.sector}
              onChange={(e) => setForm((f) => ({ ...f, sector: e.target.value as Sector }))}
              className="w-full rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-9 text-[12.5px] text-zinc-200 outline-none focus:border-white/[0.2] transition-colors"
            >
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Location" error={errors.location}>
            <input
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="e.g. Denver, US"
              className="w-full rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-9 text-[12.5px] text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-white/[0.2] transition-colors"
            />
          </Field>
        </div>
      </Modal>

      {/* View / Edit drawer */}
      <Drawer
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing?.name ?? ""}
        description="Organization profile"
      >
        {viewing && (
          <div className="space-y-5">
            <DetailRow label="Sector" value={viewing.sector} />
            <DetailRow label="Location" value={viewing.location} />
            <DetailRow label="Status" value={<StatusBadge status={viewing.status} />} />
            <DetailRow label="Joined Network" value={formatDate(viewing.joined)} />
            <DetailRow label="Threat Contributions" value={String(viewing.contributions)} />
            <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-3 text-[11.5px] leading-relaxed text-zinc-500">
              Contributions reflect the number of blind-fingerprinted indicators this organization
              has submitted to the network. Raw indicator values are never stored against the
              organization identity.
            </div>
          </div>
        )}
      </Drawer>

      {/* Delete confirmation */}
      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Remove organization"
        description="This action cannot be undone."
        footer={
          <>
            <button
              onClick={() => setDeleting(null)}
              className="rounded-md border border-white/[0.08] px-3.5 h-9 text-[12.5px] text-zinc-300 hover:bg-white/[0.05] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="rounded-md bg-rose-500/90 hover:bg-rose-500 px-3.5 h-9 text-[12.5px] font-medium text-white transition-colors"
            >
              Remove Organization
            </button>
          </>
        }
      >
        <p className="text-[13px] text-zinc-400">
          Are you sure you want to remove{" "}
          <span className="font-medium text-zinc-200">{deleting?.name}</span> from the network?
          Their historical threat contributions will remain corroborated but will no longer be
          attributable for future submissions.
        </p>
      </Modal>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11.5px] font-medium text-zinc-400">{label}</label>
      {children}
      {error && <p className="mt-1 text-[11px] text-rose-400">{error}</p>}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.05] pb-3">
      <span className="text-[11.5px] text-zinc-500">{label}</span>
      <span className="text-[12.5px] text-zinc-200">{value}</span>
    </div>
  );
}

function IconButton({
  icon: Icon,
  label,
  onClick,
  danger,
}: {
  icon: typeof Eye;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 hover:bg-white/[0.06] transition-colors ${
        danger ? "hover:text-rose-400" : "hover:text-zinc-200"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/[0.05] border border-white/[0.08] text-zinc-500">
        <X className="h-4 w-4" />
      </div>
      <p className="text-[13px] font-medium text-zinc-300">No organizations found</p>
      <p className="text-[12px] text-zinc-500">
        {query ? `No results match "${query}".` : "Try adjusting your filters."}
      </p>
    </div>
  );
}
