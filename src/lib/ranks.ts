import type { Rank, RankInfo } from "./types";

export const RANK_INFO: Record<Rank, RankInfo> = {
  0: { rank: 0, label: "王者", title: "Champion" },
  1: { rank: 1, label: "平民", title: "Commoner" },
  2: { rank: 2, label: "雑魚", title: "Zako" },
};
