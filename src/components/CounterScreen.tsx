"use client";

import { motion } from "framer-motion";
import { Flag, RotateCcw } from "lucide-react";
import { PlayerZone } from "@/components/PlayerZone";
import type { Player, Rank } from "@/lib/types";

type CounterScreenProps = {
  sortedPlayers: Player[];
  rankMap: Map<string, number>;
  betAmount: number;
  onWin: (playerId: string) => void;
  onSettle: () => void;
  onReset: () => void;
};

export function CounterScreen({
  sortedPlayers,
  rankMap,
  betAmount,
  onWin,
  onSettle,
  onReset,
}: CounterScreenProps) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex shrink-0 items-center justify-between border-b border-stone-800 bg-stone-950/80 px-4 py-2">
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-stone-500 transition hover:text-stone-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          最初から
        </button>
        <p className="text-xs font-medium tracking-wider text-amber-500/80">
          ベット {betAmount}円
        </p>
        <button
          onClick={onSettle}
          className="flex items-center gap-1 rounded-lg bg-stone-800 px-3 py-1.5 text-xs font-medium text-stone-300 transition hover:bg-stone-700"
        >
          <Flag className="h-3.5 w-3.5" />
          精算
        </button>
      </header>

      <div className="flex flex-1 flex-col overflow-hidden">
        {sortedPlayers.map((player, displayIndex) => (
          <PlayerZone
            key={player.id}
            player={player}
            rank={rankMap.get(player.id)! as Rank}
            displayIndex={displayIndex}
            betAmount={betAmount}
            onWin={() => onWin(player.id)}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="shrink-0 border-t border-stone-800 bg-stone-950/90 px-4 py-3"
      >
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onSettle}
          className="w-full rounded-xl border border-amber-700/40 bg-gradient-to-r from-stone-900 to-stone-800 py-3 text-sm font-bold tracking-wide text-amber-200 transition hover:border-amber-600/60"
        >
          ゲーム終了・精算
        </motion.button>
      </motion.div>
    </div>
  );
}
