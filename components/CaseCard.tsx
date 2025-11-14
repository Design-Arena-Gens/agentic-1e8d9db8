"use client";

import { motion } from "framer-motion";
import { CaseDefinition } from "@/lib/data";
import classNames from "classnames";

type Props = {
  data: CaseDefinition;
  active: boolean;
  onSelect: () => void;
};

export function CaseCard({ data, active, onSelect }: Props) {
  return (
    <motion.button
      onClick={onSelect}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classNames(
        "relative flex min-h-[220px] flex-col overflow-hidden rounded-2xl border transition-all duration-300",
        "bg-gradient-to-br from-slate-950/80 via-slate-900/50 to-slate-900/30",
        "border-slate-800/60",
        active ? "ring-2 ring-case-accent shadow-glow" : "hover:border-slate-600/70"
      )}
      style={{ boxShadow: active ? "0 0 24px rgba(255, 107, 53, 0.35)" : undefined }}
    >
      <div
        className="absolute inset-0 opacity-70 transition-opacity duration-500"
        style={{ background: data.backdrop }}
        aria-hidden
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-radial-fade opacity-70" aria-hidden />
      <div className="relative z-10 flex flex-1 flex-col p-5 text-left">
        <div className="mb-4 h-2 w-16 rounded-full" style={{ background: data.accent }} />
        <h3 className="mb-2 text-xl font-semibold text-slate-100 title-glow">{data.name}</h3>
        <p className="text-sm text-slate-300/90">{data.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm text-slate-300/90">
          <span className="font-semibold text-slate-100">₩ {data.price.toLocaleString()}</span>
          <span className="rounded-full border border-slate-700/60 px-3 py-1 text-xs uppercase tracking-wide text-slate-300/80">
            {data.items.length} drops
          </span>
        </div>
      </div>
    </motion.button>
  );
}
