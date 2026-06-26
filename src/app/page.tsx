"use client";

import { useCallback, useRef, useState } from "react";
import { CounterScreen } from "@/components/CounterScreen";
import { RevolutionOverlay } from "@/components/RevolutionOverlay";
import { SettlementScreen } from "@/components/SettlementScreen";
import { SetupScreen } from "@/components/SetupScreen";
import { fireCoinSuctionEffect } from "@/lib/confetti";
import {
  calculateMinimumPayments,
  getDisplayRankMap,
  getRankMap,
  isNeutralPhase,
  sortPlayersByBalance,
} from "@/lib/settlement";
import type { Player, Rank, Screen } from "@/lib/types";

const DEFAULT_NAMES: [string, string, string] = [
  "プレイヤー1",
  "プレイヤー2",
  "プレイヤー3",
];

const BET_PRESETS = [100, 200, 500] as const;

function createPlayers(names: [string, string, string]): Player[] {
  return names.map((name, i) => ({
    id: `player-${i}`,
    name: name.trim(),
    balance: 0,
  }));
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("setup");
  const [names, setNames] = useState<[string, string, string]>(DEFAULT_NAMES);
  const [nextBetAmount, setNextBetAmount] = useState(100);
  const [players, setPlayers] = useState<Player[]>([]);
  const [showRevolution, setShowRevolution] = useState(false);
  const [revolutionPlayer, setRevolutionPlayer] = useState("");
  const [zakoEffectIds, setZakoEffectIds] = useState<Set<string>>(new Set());

  const prevRankMapRef = useRef<Map<string, Rank>>(new Map());

  const handleStart = useCallback(() => {
    const newPlayers = createPlayers(names);
    setPlayers(newPlayers);
    prevRankMapRef.current = getRankMap(newPlayers);
    setNextBetAmount(100);
    setZakoEffectIds(new Set());
    setScreen("counter");
  }, [names]);

  const handleWin = useCallback(
    (winnerId: string) => {
      const bet = nextBetAmount;
      if (bet <= 0) return;

      const wasNeutral = isNeutralPhase(players);
      const prevRankMap = prevRankMapRef.current;
      const prevSorted = sortPlayersByBalance(players);
      const winnerDisplayIndex = prevSorted.findIndex((p) => p.id === winnerId);

      const updated = players.map((p) => {
        if (p.id === winnerId) {
          return { ...p, balance: p.balance + bet * 2 };
        }
        return { ...p, balance: p.balance - bet };
      });

      const newRankMap = getRankMap(updated);
      const prevRank = prevRankMap.get(winnerId);
      const newRank = newRankMap.get(winnerId);

      // 雑魚が王者になった場合に革命
      if (!wasNeutral && prevRank === 2 && newRank === 0) {
        const winner = updated.find((p) => p.id === winnerId);
        if (winner) {
          setRevolutionPlayer(winner.name);
          setShowRevolution(true);
        }
      }

      // 雑魚に落ちた瞬間の哀愁エフェクト
      const newZakoIds = new Set<string>();
      if (wasNeutral) {
        for (const p of updated) {
          if (newRankMap.get(p.id) === 2) newZakoIds.add(p.id);
        }
      } else {
        for (const p of updated) {
          const prev = prevRankMap.get(p.id);
          const next = newRankMap.get(p.id);
          if (prev !== 2 && next === 2) newZakoIds.add(p.id);
        }
      }
      if (newZakoIds.size > 0) {
        setZakoEffectIds(newZakoIds);
        setTimeout(() => setZakoEffectIds(new Set()), 3500);
      }

      prevRankMapRef.current = newRankMap;
      setPlayers(updated);

      const newSorted = sortPlayersByBalance(updated);
      const newDisplayIndex = newSorted.findIndex((p) => p.id === winnerId);
      fireCoinSuctionEffect(
        newDisplayIndex >= 0 ? newDisplayIndex : winnerDisplayIndex,
      );
    },
    [players, nextBetAmount],
  );

  const handleSettle = useCallback(() => {
    setScreen("settlement");
  }, []);

  const handleReset = useCallback(() => {
    setScreen("setup");
    setPlayers([]);
    setNextBetAmount(100);
    setShowRevolution(false);
    setRevolutionPlayer("");
    setZakoEffectIds(new Set());
    prevRankMapRef.current = new Map();
  }, []);

  const handleNamesChange = useCallback((index: number, value: string) => {
    setNames((prev) => {
      const next = [...prev] as [string, string, string];
      next[index] = value;
      return next;
    });
  }, []);

  const sortedPlayers = sortPlayersByBalance(players);
  const displayRankMap = getDisplayRankMap(players);
  const payments = calculateMinimumPayments(players);

  return (
    <main className="mx-auto h-full w-full max-w-lg">
      {screen === "setup" && (
        <SetupScreen
          names={names}
          onNamesChange={handleNamesChange}
          onStart={handleStart}
        />
      )}

      {screen === "counter" && (
        <CounterScreen
          sortedPlayers={sortedPlayers}
          displayRankMap={displayRankMap}
          nextBetAmount={nextBetAmount}
          betPresets={BET_PRESETS}
          zakoEffectIds={zakoEffectIds}
          isNeutralPhase={isNeutralPhase(players)}
          onBetChange={setNextBetAmount}
          onWin={handleWin}
          onSettle={handleSettle}
          onReset={handleReset}
        />
      )}

      {screen === "settlement" && (
        <SettlementScreen
          players={players}
          payments={payments}
          onBack={() => setScreen("counter")}
          onReset={handleReset}
        />
      )}

      <RevolutionOverlay
        show={showRevolution}
        playerName={revolutionPlayer}
        onComplete={() => setShowRevolution(false)}
      />
    </main>
  );
}
