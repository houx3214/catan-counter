"use client";

import { motion } from "framer-motion";
import { Castle, Coins, Sparkles } from "lucide-react";

type SetupScreenProps = {
  names: [string, string, string];
  betAmount: number;
  onNamesChange: (index: number, value: string) => void;
  onBetChange: (value: number) => void;
  onStart: () => void;
};

export function SetupScreen({
  names,
  betAmount,
  onNamesChange,
  onBetChange,
  onStart,
}: SetupScreenProps) {
  const canStart = names.every((n) => n.trim().length > 0) && betAmount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col items-center justify-center px-6 py-8"
    >
      <div className="mb-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <Castle className="h-8 w-8 text-amber-400" />
          <Sparkles className="h-5 w-5 text-amber-300" />
        </div>
        <h1 className="text-2xl font-bold tracking-wide text-amber-100">
          カタン精算カウンター
        </h1>
        <p className="mt-2 text-sm text-stone-400">
          領主と農奴 — 3人専用・格差社会精算
        </p>
      </div>

      <div className="w-full max-w-sm space-y-5">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <label className="mb-1.5 block text-xs font-medium tracking-wider text-stone-500 uppercase">
              開拓者 {i + 1}
            </label>
            <input
              type="text"
              value={names[i]}
              onChange={(e) => onNamesChange(i, e.target.value)}
              placeholder={`プレイヤー${i + 1}`}
              className="w-full rounded-xl border border-stone-700 bg-stone-900/80 px-4 py-3 text-lg text-stone-100 placeholder:text-stone-600 outline-none transition focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20"
              maxLength={12}
            />
          </div>
        ))}

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-wider text-stone-500 uppercase">
            <Coins className="h-3.5 w-3.5" />
            1ゲームのベット額
          </label>
          <div className="relative">
            <input
              type="number"
              value={betAmount}
              onChange={(e) => onBetChange(Math.max(0, Number(e.target.value)))}
              min={1}
              className="w-full rounded-xl border border-stone-700 bg-stone-900/80 px-4 py-3 pr-10 text-lg text-stone-100 outline-none transition focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20"
            />
            <span className="absolute top-1/2 right-4 -translate-y-1/2 text-stone-500">
              円
            </span>
          </div>
          <p className="mt-1.5 text-xs text-stone-600">
            勝者 +{betAmount * 2}円 / 敗者 −{betAmount}円
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          disabled={!canStart}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-4 text-lg font-bold tracking-wide text-stone-950 shadow-lg shadow-amber-900/40 transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          開拓開始
        </motion.button>
      </div>
    </motion.div>
  );
}
