export type Player = {
  id: string;
  name: string;
  balance: number;
};

export type GameConfig = {
  players: Player[];
  betAmount: number;
};

export type Rank = 0 | 1 | 2;

export type RankInfo = {
  rank: Rank;
  label: string;
  title: string;
};

export type Payment = {
  from: string;
  to: string;
  amount: number;
};

export type Screen = "setup" | "counter" | "settlement";
