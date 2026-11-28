"use client";

import { X } from "lucide-react";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function Drawer({ open, onClose, title, description, children }: DrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 h-full w-full max-w-md border-l border-white/[0.08] bg-[#0B0C0E] shadow-2xl shadow-black/50 flex flex-col animate-in slide-in-from-right duration-200">
        <div className="flex items-start justify-between border-b border-white/[0.06] px-5 py-4 shrink-0">
          <div>
            <h2 className="text-[14px] font-semibold text-zinc-100">{title}</h2>
            {description && <p className="mt-0.5 text-[12px] text-zinc-500">{description}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
      </div>
    </div>
  );
}
