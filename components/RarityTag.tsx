"use client";

import classNames from "classnames";
import { rarities, Rarity } from "@/lib/data";

type Props = {
  rarity: Rarity;
};

export function RarityTag({ rarity }: Props) {
  const palette = rarities[rarity];
  return (
    <span
      className={classNames(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        "transition-all duration-300",
        palette.text,
        palette.border,
        "bg-gradient-to-br",
        palette.accent,
        "shadow-[0_0_25px_rgba(255,255,255,0.08)]"
      )}
    >
      {palette.label}
    </span>
  );
}
