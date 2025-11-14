"use client";

import { useMemo, useState } from "react";
import classNames from "classnames";
import { rarities, Rarity, Skin } from "@/lib/data";
import { RarityTag } from "./RarityTag";

export type InventoryItem = {
  instanceId: string;
  skin: Skin;
  obtainedAt: number;
};

const rarityFilters: { value: Rarity | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "consumer", label: "Consumer" },
  { value: "industrial", label: "Industrial" },
  { value: "mil-spec", label: "Mil-Spec" },
  { value: "restricted", label: "Restricted" },
  { value: "classified", label: "Classified" },
  { value: "covert", label: "Covert" },
  { value: "exceedingly-rare", label: "Exceedingly Rare" }
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "value", label: "Most Valuable" },
  { value: "rarity", label: "Rarity" }
];

type Props = {
  items: InventoryItem[];
  onSell: (item: InventoryItem) => void;
};

export function InventoryPanel({ items, onSell }: Props) {
  const [rarityFilter, setRarityFilter] = useState<Rarity | "all">("all");
  const [weaponFilter, setWeaponFilter] = useState<string>("All");
  const [sort, setSort] = useState<string>("newest");

  const weaponOptions = useMemo(() => {
    const weapons = new Set(items.map((entry) => entry.skin.weapon));
    return ["All", ...Array.from(weapons).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    let filteredItems = [...items];
    if (rarityFilter !== "all") {
      filteredItems = filteredItems.filter((entry) => entry.skin.rarity === rarityFilter);
    }
    if (weaponFilter !== "All") {
      filteredItems = filteredItems.filter((entry) => entry.skin.weapon === weaponFilter);
    }
    switch (sort) {
      case "value":
        filteredItems.sort((a, b) => b.skin.value - a.skin.value);
        break;
      case "rarity": {
        const rarityRank: Record<string, number> = {
          consumer: 0,
          industrial: 1,
          "mil-spec": 2,
          restricted: 3,
          classified: 4,
          covert: 5,
          "exceedingly-rare": 6
        };
        filteredItems.sort((a, b) => rarityRank[b.skin.rarity] - rarityRank[a.skin.rarity]);
        break;
      }
      default:
        filteredItems.sort((a, b) => b.obtainedAt - a.obtainedAt);
        break;
    }
    return filteredItems;
  }, [items, rarityFilter, weaponFilter, sort]);

  return (
    <div className="rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-950/80 via-slate-950/60 to-slate-900/50 p-6 shadow-[0_0_50px_rgba(15,17,30,0.55)]">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100 title-glow">Inventory</h2>
          <p className="text-sm text-slate-400">Track your pulls, filter by rarity, and flip skins for extra coins.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            className="rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-widest text-slate-200 outline-none transition-all hover:border-slate-500/70"
            value={rarityFilter}
            onChange={(event) => setRarityFilter(event.target.value as Rarity | "all")}
          >
            {rarityFilters.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-widest text-slate-200 outline-none transition-all hover:border-slate-500/70"
            value={weaponFilter}
            onChange={(event) => setWeaponFilter(event.target.value)}
          >
            {weaponOptions.map((weapon) => (
              <option key={weapon} value={weapon}>
                {weapon}
              </option>
            ))}
          </select>

          <select
            className="rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-widest text-slate-200 outline-none transition-all hover:border-slate-500/70"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="fancy-scroll grid max-h-[520px] gap-4 overflow-y-auto pr-2 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/70 bg-slate-900/40 text-center text-sm text-slate-500">
            No items yet. Spin cases to fill out your armory.
          </div>
        ) : (
          filtered.map((entry) => {
            const palette = rarities[entry.skin.rarity];
            return (
              <div
                key={entry.instanceId}
                className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-800/70 bg-gradient-to-br from-slate-950/90 to-slate-900/60 p-4 transition-all duration-300 hover:border-slate-500/70"
              >
                <div
                  className="absolute inset-x-0 top-0 h-24 opacity-60 transition-opacity duration-500 group-hover:opacity-90"
                  style={{ background: `radial-gradient(circle at top, ${entry.skin.vibrantColor}, transparent 70%)` }}
                  aria-hidden
                />
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{entry.skin.name}</p>
                    <p className="text-xs uppercase tracking-wider text-slate-400">{entry.skin.weapon}</p>
                  </div>
                  <span className="text-3xl">{entry.skin.icon}</span>
                </div>
                <div className="relative flex items-center justify-between">
                  <RarityTag rarity={entry.skin.rarity} />
                  <span className="text-sm font-semibold text-slate-100">₩ {entry.skin.value.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{new Date(entry.obtainedAt).toLocaleTimeString()}</span>
                  <button
                    onClick={() => onSell(entry)}
                    className={classNames(
                      "rounded-full border px-3 py-1 font-semibold uppercase tracking-wide transition-all",
                      "border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-case-accent hover:text-case-accent"
                    )}
                  >
                    Sell for ₩ {(Math.round(entry.skin.value * 0.6)).toLocaleString()}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
