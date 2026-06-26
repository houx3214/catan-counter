"use client";

import { motion } from "framer-motion";
import { Crown, Shovel, User } from "lucide-react";
import { RANK_INFO } from "@/lib/ranks";
import type { Player, Rank } from "@/lib/types";

type PlayerZoneProps = {
  player: Player;
  rank: Rank;
  displayIndex: number;
  betAmount: number;
  onWin: () => void;
};

const rankStyles: Record<
  Rank,
  { container: string; accent: string; text: string; border: string }
> = {
  0: {
    container: "lord-gradient lord-shimmer",
    accent: "text-amber-300",
    text: "text-amber-50",
    border: "border-amber-500/40",
  },
  1: {
    container: "bg-stone-800/90",
    accent: "text-stone-300",
    text: "text-stone-100",
    border: "border-stone-600/40",
  },
  2: {
    container: "serf-texture",
    accent: "text-amber-900/80",
    text: "text-stone-400",
    border: "border-stone-800/60",
  },
};

function RankIcon({ rank }: { rank: Rank }) {
  if (rank === 0) return <Crown className="h-7 w-7 text-amber-400 drop-shadow-[0_0_8px_rgba(245,215,110,0.6)]" />;
  if (rank === 2) return <Shovel className="h-6 w-6 text-stone-600 rotate-45" />;
  return <User className="h-6 w-6 text-stone-400" />;
}

export function PlayerZone({
  player,
  rank,
  displayIndex,
  betAmount,
  onWin,
}: PlayerZoneProps) {
  const info = RANK_INFO[rank];
  const styles = rankStyles[rank];
  const balanceColor =
    player.balance > 0
      ? "text-emerald-400"
      : player.balance < 0
        ? "text-red-400"
        : "text-stone-400";

  return (
    <motion.section
      layout
      layoutId={`player-${player.id}`}
      initial={false}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`relative flex flex-1 flex-col items-center justify-center border-b ${styles.border} ${styles.container} overflow-hidden`}
    >
      {rank === 0 && (
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute top-2 left-4 h-1 w-12 rounded-full bg-amber-400/40" />
          <div className="absolute top-4 right-6 h-1 w-8 rounded-full bg-amber-400/30" />
          <div className="absolute bottom-6 left-8 h-1 w-16 rounded-full bg-amber-400/20" />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-1 px-4">
        <div className="flex items-center gap-2">
          <RankIcon rank={rank} />
          <span
            className={`text-xs font-bold tracking-[0.2em] uppercase ${styles.accent}`}
          >
            {info.label}
          </span>
        </div>

        <h2 className={`text-xl font-bold ${styles.text}`}>{player.name}</h2>

        <motion.p
          key={player.balance}
          initial={{ scale: 1.3, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-4xl font-black tabular-nums ${balanceColor}`}
        >
          {player.balance > 0 ? "+" : ""}
          {player.balance.toLocaleString()}
          <span className="ml-1 text-lg font-medium text-stone-500">円</span>
        </motion.p>

        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={onWin}
          className={`mt-2 rounded-full px-8 py-2.5 text-sm font-bold tracking-wide transition ${
            rank === 0
              ? "bg-amber-500/90 text-stone-950 shadow-lg shadow-amber-900/50 hover:bg-amber-400"
              : rank === 2
                ? "bg-stone-700/80 text-stone-300 hover:bg-stone-600"
                : "bg-stone-600/80 text-stone-100 hover:bg-stone-500"
          }`}
        >
          勝利！
        </motion.button>

        <p className="text-[10px] text-stone-600">
          勝利で +{betAmount * 2}円
        </p>
      </div>

      {/* 表示位置インジケータ（テーブル配置用） */}
      <span className="absolute top-2 right-3 text-[10px] text-stone-600/60">
        {displayIndex === 0 ? "↑ 向かい" : displayIndex === 1 ? "← 左" : "↓ 手前"}
      </span>
    </motion.section>
  );
}
