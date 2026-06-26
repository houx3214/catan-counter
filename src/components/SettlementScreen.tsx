"use client";

import { motion } from "framer-motion";
import { ArrowRight, RotateCcw, Skull } from "lucide-react";
import type { Payment, Player } from "@/lib/types";

type SettlementScreenProps = {
  players: Player[];
  payments: Payment[];
  onBack: () => void;
  onReset: () => void;
};

function DogezaIcon() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="h-8 w-8 rounded-full bg-stone-600" />
        <div className="absolute -bottom-1 left-1/2 h-3 w-10 -translate-x-1/2 rounded-t-full bg-stone-500" />
        <div className="-mt-1 flex justify-center gap-3">
          <div className="h-5 w-2 rotate-45 rounded-full bg-stone-500" />
          <div className="h-5 w-2 -rotate-45 rounded-full bg-stone-500" />
        </div>
      </div>
      <span className="mt-1 text-[10px] text-red-400/80">土下座</span>
    </div>
  );
}

export function SettlementScreen({
  players,
  payments,
  onBack,
  onReset,
}: SettlementScreenProps) {
  const sorted = [...players].sort((a, b) => a.balance - b.balance);
  const losers = sorted.filter((p) => p.balance < 0);
  const winners = sorted.filter((p) => p.balance > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col overflow-y-auto px-5 py-6"
    >
      <div className="mb-6 text-center">
        <Skull className="mx-auto mb-2 h-8 w-8 text-red-500/70" />
        <h1 className="text-2xl font-black tracking-wide text-stone-100">
          最終精算
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          これで今日の格差社会は終わりだ…
        </p>
      </div>

      {/* 累積収支サマリー */}
      <div className="mb-6 space-y-2">
        {sorted.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-900/60 px-4 py-3"
          >
            <div className="flex items-center gap-3">
              {p.balance < 0 && <DogezaIcon />}
              <span className="font-medium text-stone-200">{p.name}</span>
            </div>
            <span
              className={`text-xl font-black tabular-nums ${
                p.balance > 0
                  ? "text-emerald-400"
                  : p.balance < 0
                    ? "text-red-400"
                    : "text-stone-500"
              }`}
            >
              {p.balance > 0 ? "+" : ""}
              {p.balance.toLocaleString()}円
            </span>
          </div>
        ))}
      </div>

      {/* 精算ルート */}
      <div className="mb-6">
        <h2 className="mb-3 text-xs font-bold tracking-[0.2em] text-amber-500/80 uppercase">
          最短精算ルート
        </h2>
        {payments.length === 0 ? (
          <p className="rounded-xl border border-stone-800 bg-stone-900/40 px-4 py-6 text-center text-stone-500">
            精算不要 — 全員トントンです
          </p>
        ) : (
          <div className="space-y-2">
            {payments.map((p, i) => (
              <motion.div
                key={`${p.from}-${p.to}-${i}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between rounded-xl border border-amber-800/30 bg-gradient-to-r from-stone-900 to-stone-800/80 px-4 py-4"
              >
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-bold text-red-400">{p.from}</span>
                  <ArrowRight className="h-4 w-4 text-amber-500" />
                  <span className="font-bold text-emerald-400">{p.to}</span>
                </div>
                <span className="text-lg font-black text-amber-300">
                  {p.amount.toLocaleString()}円
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* 煽りメッセージ */}
      {losers.length > 0 && winners.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-6 text-center text-sm text-stone-500"
        >
          <span className="text-red-400/90">{losers.map((l) => l.name).join("・")}</span>
          {" "}よ、{" "}
          <span className="text-emerald-400/90">{winners.map((w) => w.name).join("・")}</span>
          {" "}に土下座して精算せよ！
        </motion.p>
      )}

      <div className="mt-auto space-y-2">
        <button
          onClick={onBack}
          className="w-full rounded-xl border border-stone-700 py-3 text-sm text-stone-400 transition hover:border-stone-600 hover:text-stone-200"
        >
          カウンターに戻る
        </button>
        <button
          onClick={onReset}
          className="w-full rounded-xl bg-stone-800 py-3 text-sm font-medium text-stone-300 transition hover:bg-stone-700"
        >
          <RotateCcw className="mr-1 inline h-3.5 w-3.5" />
          新しいゲームを始める
        </button>
      </div>
    </motion.div>
  );
}
