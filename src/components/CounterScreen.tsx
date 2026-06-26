"use client";

import { motion } from "framer-motion";
import { Coins, Flag, RotateCcw } from "lucide-react";
import { PlayerZone } from "@/components/PlayerZone";
import type { Player, Rank } from "@/lib/types";

type CounterScreenProps = {
  sortedPlayers: Player[];
  displayRankMap: Map<string, Rank>;
  nextBetAmount: number;
  betPresets: readonly number[];
  zakoEffectIds: Set<string>;
  isNeutralPhase: boolean;
  onBetChange: (value: number) => void;
  onWin: (playerId: string) => void;
  onSettle: () => void;
  onReset: () => void;
};

export function CounterScreen({
  sortedPlayers,
  displayRankMap,
  nextBetAmount,
  betPresets,
  zakoEffectIds,
  isNeutralPhase,
  onBetChange,
  onWin,
  onSettle,
  onReset,
}: CounterScreenProps) {
  return (
    <div className="flex h-full flex-col">
      <header className="shrink-0 border-b border-stone-800 bg-stone-950/90 px-4 py-2.5">
        <div className="mb-2 flex items-center justify-between">
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-stone-500 transition hover:text-stone-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            最初から
          </button>
          {isNeutralPhase && (
            <span className="text-[10px] text-stone-500">
              全員平民 — 最初の1勝で格差が始まる
            </span>
          )}
          <button
            onClick={onSettle}
            className="flex items-center gap-1 rounded-lg bg-stone-800 px-3 py-1.5 text-xs font-medium text-stone-300 transition hover:bg-stone-700"
          >
            <Flag className="h-3.5 w-3.5" />
            精算
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Coins className="h-4 w-4 shrink-0 text-amber-500" />
          <span className="shrink-0 text-xs text-stone-400">今回の賭け金</span>
          <input
            type="number"
            value={nextBetAmount}
            onChange={(e) => onBetChange(Math.max(0, Number(e.target.value)))}
            min={1}
            className="w-20 rounded-lg border border-stone-700 bg-stone-900 px-2 py-1 text-center text-sm font-bold text-amber-200 outline-none focus:border-amber-500/60"
          />
          <span className="text-xs text-stone-500">円</span>
          <div className="ml-auto flex gap-1">
            {betPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => onBetChange(preset)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  nextBetAmount === preset
                    ? "bg-amber-600/80 text-stone-950"
                    : "bg-stone-800 text-stone-400 hover:bg-stone-700"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col overflow-hidden">
        {sortedPlayers.map((player, displayIndex) => (
          <PlayerZone
            key={player.id}
            player={player}
            rank={displayRankMap.get(player.id)!}
            displayIndex={displayIndex}
            betAmount={nextBetAmount}
            showZakoEffect={zakoEffectIds.has(player.id)}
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
