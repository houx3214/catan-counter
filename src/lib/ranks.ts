import type { Rank, RankInfo } from "./types";

export const RANK_INFO: Record<Rank, RankInfo> = {
  0: { rank: 0, label: "領主", title: "Lord" },
  1: { rank: 1, label: "平民", title: "Commoner" },
  2: { rank: 2, label: "農奴", title: "Serf" },
};
