"use client";

import { motion } from "framer-motion";

const bundles = [
  { id: "pulse", label: "Pulse Pack", amount: 1000, price: "FREE" },
  { id: "surge", label: "Surge Bundle", amount: 2500, price: "FREE" },
  { id: "overdrive", label: "Overdrive Cache", amount: 5000, price: "FREE" }
];

type Props = {
  balance: number;
  onPurchase: (amount: number) => void;
  totalSpent: number;
};

export function CurrencyPanel({ balance, onPurchase, totalSpent }: Props) {
  return (
    <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950/85 via-slate-950/65 to-slate-900/45 p-6 shadow-[0_0_50px_rgba(4,217,255,0.18)]">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-100 title-glow">Bankroll</h2>
        <p className="text-sm text-slate-400">
          Stock up on coins instantly to keep the streak alive. Microtransactions are simulated only.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-800/70 bg-slate-950/70 p-4">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>Current balance</span>
          <span className="text-lg font-semibold text-slate-100">₩ {balance.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-500">
          <span>Fake purchases processed</span>
          <span>₩ {totalSpent.toLocaleString()}</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {bundles.map((bundle, index) => (
          <motion.button
            key={bundle.id}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onPurchase(bundle.amount)}
            className="group relative overflow-hidden rounded-2xl border border-slate-800/70 bg-gradient-to-br from-slate-950/90 to-slate-900/60 p-4 text-left transition-all duration-300 hover:border-case-secondary/80"
          >
            <div
              className="absolute inset-0 opacity-70 blur-[40px] transition-opacity duration-500 group-hover:opacity-95"
              style={{
                background:
                  index === 0
                    ? "linear-gradient(135deg, rgba(255,107,53,0.5), rgba(79,70,229,0.25))"
                    : index === 1
                      ? "linear-gradient(135deg, rgba(4,217,255,0.4), rgba(79,70,229,0.25))"
                      : "linear-gradient(135deg, rgba(248,113,113,0.4), rgba(79,70,229,0.25))"
              }}
              aria-hidden
            />
            <div className="relative flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-widest text-slate-200">
                  {bundle.label}
                </span>
                <span className="rounded-full border border-slate-700/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Instant
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-100">₩ {bundle.amount.toLocaleString()}</div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">{bundle.price}</span>
              <p className="text-xs text-slate-400">
                Adds coins directly to your balance to keep opening with zero friction.
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
