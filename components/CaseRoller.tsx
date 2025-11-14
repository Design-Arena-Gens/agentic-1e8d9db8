"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import classNames from "classnames";
import { CaseDefinition, Skin } from "@/lib/data";
import { buildRollSequence } from "@/lib/random";
import { playReward, playTick } from "@/lib/audio";
import { RarityTag } from "./RarityTag";

const CARD_WIDTH = 160;
const CARD_GAP = 18;
const CARD_FULL = CARD_WIDTH + CARD_GAP;

type RollState = {
  sequence: Skin[];
  winningItem: Skin;
  winningIndex: number;
};

type Props = {
  selectedCase: CaseDefinition | null;
  balance: number;
  onSpend: (amount: number) => void;
  onResult: (item: Skin) => void;
  disabled?: boolean;
};

export function CaseRoller({ selectedCase, balance, onSpend, onResult, disabled }: Props) {
  const [isRolling, setIsRolling] = useState(false);
  const [roll, setRoll] = useState<RollState | null>(null);
  const [headline, setHeadline] = useState<string>("Ready to roll?");

  const controls = useAnimation();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const canRoll = useMemo(() => {
    if (!selectedCase) return false;
    return !isRolling && balance >= selectedCase.price && !disabled;
  }, [selectedCase, balance, isRolling, disabled]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setRoll(null);
  }, [selectedCase?.id]);

  const handleRoll = async () => {
    if (!selectedCase || !canRoll) return;
    setIsRolling(true);
    setHeadline("Rolling...");
    onSpend(selectedCase.price);

    const { sequence, winningIndex, winningItem } = buildRollSequence(selectedCase);
    setRoll({ sequence, winningIndex, winningItem });

    if (intervalRef.current) clearInterval(intervalRef.current);

    const container = viewportRef.current;
    const containerWidth = container?.offsetWidth ?? 0;
    const centerOffset = containerWidth / 2 - CARD_WIDTH / 2;
    const target = winningIndex * CARD_FULL - centerOffset;

    await controls.set({ x: 0 });

    intervalRef.current = setInterval(() => playTick(), 120);

    await controls.start({
      x: -target,
      transition: {
        duration: 5.3,
        ease: [0.12, 0.01, 0, 1]
      }
    });

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    playReward();
    onResult(winningItem);
    setHeadline(`You pulled ${winningItem.name}!`);
    setIsRolling(false);
  };

  return (
    <div className="w-full rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-950/90 via-slate-950/70 to-slate-900/50 p-6 shadow-[0_0_60px_rgba(15,17,30,0.6)]">
      <div className="mb-6 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100 title-glow">Case Roll</h2>
          <p className="text-sm text-slate-400">{roll ? headline : "Spin the carousel and feel the hype."}</p>
        </div>
        {selectedCase ? (
          <span className="rounded-full border border-slate-800/80 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-widest text-slate-300">
            {selectedCase.name}
          </span>
        ) : null}
      </div>

      <div className="relative flex flex-col gap-4">
        <div
          ref={viewportRef}
          className="relative overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/90"
        >
          <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-gradient-to-b from-case-accent via-slate-100 to-case-accent shadow-[0_0_25px_rgba(255,107,53,0.6)]" />
          <motion.div
            className="flex w-full items-center gap-[18px] px-[240px] py-6 sm:px-[320px] lg:px-[420px]"
            animate={controls}
          >
            {(roll?.sequence ?? selectedCase?.items ?? []).map((item, index) => {
              const isWinning = roll && index === roll.winningIndex;
              return (
                <div
                  key={`${item.id}-${index}`}
                  className={classNames(
                    "relative flex h-48 w-[160px] flex-col items-center justify-between overflow-hidden rounded-2xl border p-4 transition-transform duration-300",
                    "bg-gradient-to-br from-slate-900/95 to-slate-900/40 text-center",
                    isWinning ? "border-amber-400 shadow-[0_0_45px_rgba(250,204,21,0.6)] scale-105" : "border-slate-800"
                  )}
                  style={{
                    boxShadow: isWinning ? "0 0 30px rgba(250, 204, 21, 0.4)" : undefined
                  }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">{item.weapon}</p>
                  </div>
                  <RarityTag rarity={item.rarity} />
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm text-slate-400">
              Balance: <span className="font-semibold text-slate-100">₩ {balance.toLocaleString()}</span>
            </p>
            {selectedCase ? (
              <p className="text-xs text-slate-500">
                Each roll costs ₩ {selectedCase.price.toLocaleString()} — rarities scale with the case lineup.
              </p>
            ) : (
              <p className="text-xs text-slate-500">Select a case to begin.</p>
            )}
          </div>

          <button
            onClick={handleRoll}
            disabled={!canRoll}
            className={classNames(
              "rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-widest transition-all duration-300",
              canRoll
                ? "bg-case-accent text-slate-950 shadow-glow hover:scale-[1.02]"
                : "bg-slate-800/80 text-slate-500 cursor-not-allowed"
            )}
          >
            {isRolling ? "Spinning..." : "Open Case"}
          </button>
        </div>
      </div>
    </div>
  );
}
