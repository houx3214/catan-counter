"use client";

import { useCallback, useRef, useState } from "react";
import { CounterScreen } from "@/components/CounterScreen";
import { RevolutionOverlay } from "@/components/RevolutionOverlay";
import { SettlementScreen } from "@/components/SettlementScreen";
import { SetupScreen } from "@/components/SetupScreen";
import { fireCoinSuctionEffect } from "@/lib/confetti";
import {
  calculateMinimumPayments,
  getRankMap,
  sortPlayersByBalance,
} from "@/lib/settlement";
import type { Player, Screen } from "@/lib/types";

const DEFAULT_NAMES: [string, string, string] = [
  "プレイヤー1",
  "プレイヤー2",
  "プレイヤー3",
];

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
  const [betAmount, setBetAmount] = useState(100);
  const [players, setPlayers] = useState<Player[]>([]);
  const [showRevolution, setShowRevolution] = useState(false);
  const [revolutionPlayer, setRevolutionPlayer] = useState("");

  const prevRankMapRef = useRef<Map<string, number>>(new Map());

  const handleStart = useCallback(() => {
    const newPlayers = createPlayers(names);
    setPlayers(newPlayers);
    prevRankMapRef.current = getRankMap(newPlayers);
    setScreen("counter");
  }, [names]);

  const handleWin = useCallback(
    (winnerId: string) => {
      const prevRankMap = prevRankMapRef.current;
      const prevSorted = sortPlayersByBalance(players);
      const winnerDisplayIndex = prevSorted.findIndex((p) => p.id === winnerId);

      const updated = players.map((p) => {
        if (p.id === winnerId) {
          return { ...p, balance: p.balance + betAmount * 2 };
        }
        return { ...p, balance: p.balance - betAmount };
      });

      const newRankMap = getRankMap(updated);
      const prevRank = prevRankMap.get(winnerId);
      const newRank = newRankMap.get(winnerId);

      // 農奴(2位→index2)が領主(index0)になった場合に革命
      if (prevRank === 2 && newRank === 0) {
        const winner = updated.find((p) => p.id === winnerId);
        if (winner) {
          setRevolutionPlayer(winner.name);
          setShowRevolution(true);
        }
      }

      prevRankMapRef.current = newRankMap;
      setPlayers(updated);

      const newSorted = sortPlayersByBalance(updated);
      const newDisplayIndex = newSorted.findIndex((p) => p.id === winnerId);
      fireCoinSuctionEffect(newDisplayIndex >= 0 ? newDisplayIndex : winnerDisplayIndex);
    },
    [players, betAmount],
  );

  const handleSettle = useCallback(() => {
    setScreen("settlement");
  }, []);

  const handleReset = useCallback(() => {
    setScreen("setup");
    setPlayers([]);
    setShowRevolution(false);
    setRevolutionPlayer("");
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
  const rankMap = getRankMap(players);
  const payments = calculateMinimumPayments(players);

  return (
    <main className="mx-auto h-full w-full max-w-lg">
      {screen === "setup" && (
        <SetupScreen
          names={names}
          betAmount={betAmount}
          onNamesChange={handleNamesChange}
          onBetChange={setBetAmount}
          onStart={handleStart}
        />
      )}

      {screen === "counter" && (
        <CounterScreen
          sortedPlayers={sortedPlayers}
          rankMap={rankMap}
          betAmount={betAmount}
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
