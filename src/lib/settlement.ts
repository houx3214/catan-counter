import type { Payment, Player, Rank } from "./types";

/** 累積収支から最短精算ルートを算出（ゼロサム前提） */
export function calculateMinimumPayments(players: Player[]): Payment[] {
  const creditors = players
    .filter((p) => p.balance > 0)
    .map((p) => ({ name: p.name, remaining: p.balance }))
    .sort((a, b) => b.remaining - a.remaining);

  const debtors = players
    .filter((p) => p.balance < 0)
    .map((p) => ({ name: p.name, remaining: -p.balance }))
    .sort((a, b) => b.remaining - a.remaining);

  const payments: Payment[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].remaining, creditors[j].remaining);
    if (amount > 0) {
      payments.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount,
      });
    }
    debtors[i].remaining -= amount;
    creditors[j].remaining -= amount;
    if (debtors[i].remaining === 0) i++;
    if (creditors[j].remaining === 0) j++;
  }

  return payments;
}

export function sortPlayersByBalance(players: Player[]): Player[] {
  return [...players].sort((a, b) => b.balance - a.balance);
}

export function getRankMap(players: Player[]): Map<string, Rank> {
  const sorted = sortPlayersByBalance(players);
  return new Map(sorted.map((p, index) => [p.id, index as Rank]));
}

/** 全員スコア0の初期状態かどうか */
export function isNeutralPhase(players: Player[]): boolean {
  return players.every((p) => p.balance === 0);
}

/** 表示用ランク（初期状態は全員平民） */
export function getDisplayRankMap(players: Player[]): Map<string, Rank> {
  if (isNeutralPhase(players)) {
    return new Map(players.map((p) => [p.id, 1 as Rank]));
  }
  return getRankMap(players);
}
