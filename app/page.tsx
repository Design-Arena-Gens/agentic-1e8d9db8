"use client";

import { useEffect, useMemo, useState } from "react";
import { CaseDefinition, cases, Skin } from "@/lib/data";
import { CaseGrid } from "@/components/CaseGrid";
import { CaseRoller } from "@/components/CaseRoller";
import { CurrencyPanel } from "@/components/CurrencyPanel";
import { InventoryPanel, InventoryItem } from "@/components/InventoryPanel";

const STORAGE_KEY = "cs2-case-sim-state";
const DEFAULT_BALANCE = 3500;

type StoredState = {
  balance: number;
  inventory: InventoryItem[];
  selectedCaseId: string;
  totalPurchased: number;
};

const defaultState: StoredState = {
  balance: DEFAULT_BALANCE,
  inventory: [],
  selectedCaseId: cases[0]?.id ?? "",
  totalPurchased: 0
};

function usePersistentState() {
  const [state, setState] = useState<StoredState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<StoredState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          inventory: parsed.inventory ?? [],
          balance: parsed.balance ?? DEFAULT_BALANCE,
          selectedCaseId: parsed.selectedCaseId ?? defaultState.selectedCaseId,
          totalPurchased: parsed.totalPurchased ?? 0
        }));
      } catch (error) {
        console.error("Failed to restore save state", error);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  return { state, setState, hydrated };
}

export default function Home() {
  const { state, setState, hydrated } = usePersistentState();
  const selectedCase = useMemo<CaseDefinition | null>(
    () => cases.find((entry) => entry.id === state.selectedCaseId) ?? cases[0] ?? null,
    [state.selectedCaseId]
  );

  const handleSpend = (amount: number) => {
    setState((prev) => ({ ...prev, balance: Math.max(prev.balance - amount, 0) }));
  };

  const handleResult = (skin: Skin) => {
    setState((prev) => ({
      ...prev,
      inventory: [
        {
          instanceId: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${skin.id}-${Date.now()}`,
          skin,
          obtainedAt: Date.now()
        },
        ...prev.inventory
      ]
    }));
  };

  const handleSell = (item: InventoryItem) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.filter((entry) => entry.instanceId !== item.instanceId),
      balance: prev.balance + Math.round(item.skin.value * 0.6)
    }));
  };

  const handlePurchase = (amount: number) => {
    setState((prev) => ({
      ...prev,
      balance: prev.balance + amount,
      totalPurchased: prev.totalPurchased + amount
    }));
  };

  const shimmerClasses =
    "absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-case-accent/80 to-transparent";

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-case-bg">
        <span className="text-sm uppercase tracking-[0.4em] text-slate-500">Booting hangar...</span>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-case-bg pb-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(79,70,229,0.5),transparent_55%)] opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_0%,rgba(255,107,53,0.35),transparent_55%)] opacity-40" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pt-16 sm:px-10">
        <header className="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-950/85 via-slate-950/65 to-slate-900/50 p-8 shadow-[0_0_60px_rgba(255,107,53,0.19)]">
          <div className="absolute -left-32 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-case-accent blur-[120px] opacity-40" />
          <div className="absolute -right-20 top-14 h-56 w-56 rounded-full bg-case-secondary blur-[120px] opacity-50" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-slate-100 md:text-5xl title-glow">
                CS2 Nightworks Case Simulator
              </h1>
              <p className="max-w-2xl text-base text-slate-300 md:text-lg">
                Dive into a cinematic opening experience with fluid reels, premium lighting, and satisfying feedback.
                Stack coins, chase mythics, and curate your dream inventory — all in a high-impact package.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
                <span className="rounded-full border border-slate-700/80 px-4 py-2">Real-time Carousel</span>
                <span className="rounded-full border border-slate-700/80 px-4 py-2">Responsive Layout</span>
                <span className="rounded-full border border-slate-700/80 px-4 py-2">Inventory Manager</span>
              </div>
            </div>
            <div className="glass-panel relative flex min-w-[260px] flex-col gap-4 rounded-3xl p-6 text-sm">
              <div className="flex items-center justify-between text-slate-300">
                <span className="uppercase tracking-[0.4em] text-xs text-slate-500">Balance</span>
                <span className="text-emerald-300 text-xs uppercase tracking-[0.2em]">live</span>
              </div>
              <div className="text-4xl font-bold text-slate-100">₩ {state.balance.toLocaleString()}</div>
              <div className="space-y-2 text-xs text-slate-400">
                <p>Inventory Slots: {state.inventory.length}</p>
                <p>Total Fake Coins Purchased: ₩ {state.totalPurchased.toLocaleString()}</p>
              </div>
              <div className="relative h-12 overflow-hidden rounded-full border border-slate-800/80 bg-slate-900/80">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-case-secondary to-case-accent"
                  style={{
                    width: `${Math.min(100, (state.balance / 6000) * 100)}%`
                  }}
                />
                <span className="relative z-10 flex h-full items-center justify-center text-xs uppercase tracking-[0.3em] text-slate-100">
                  Momentum
                </span>
              </div>
              <div className="relative">
                <button
                  onClick={() => handlePurchase(2000)}
                  className="w-full rounded-full bg-case-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-950 transition-all duration-300 hover:scale-[1.01]"
                >
                  Quick Top-Up ₩2,000
                </button>
                <div className={shimmerClasses} aria-hidden />
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-8">
            <CaseRoller
              selectedCase={selectedCase}
              balance={state.balance}
              onSpend={handleSpend}
              onResult={handleResult}
            />
            <div className="rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-950/80 to-slate-900/50 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-100 title-glow">Case Lineup</h2>
                  <p className="text-sm text-slate-400">
                    Explore curated CS2-style cases with unique weapon pools and rarity weights.
                  </p>
                </div>
                <div className="rounded-full border border-slate-800/70 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.4em] text-slate-400">
                  Select a case to charge the wheel
                </div>
              </div>
              <div className="mt-6">
                <CaseGrid
                  cases={cases}
                  activeCaseId={selectedCase?.id ?? null}
                  onSelect={(id) => setState((prev) => ({ ...prev, selectedCaseId: id }))}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <CurrencyPanel
              balance={state.balance}
              onPurchase={handlePurchase}
              totalSpent={state.totalPurchased}
            />
            <InventoryPanel items={state.inventory} onSell={handleSell} />
          </div>
        </section>
      </div>
    </main>
  );
}
