import confetti from "canvas-confetti";

const COIN_COLORS = ["#FFD700", "#FFA500", "#DAA520", "#FFC107", "#F5DEB3"];

/** 中央から勝者エリアへコインが吸い込まれる演出 */
export function fireCoinSuctionEffect(winnerDisplayIndex: number) {
  const targetY = winnerDisplayIndex === 0 ? 0.15 : winnerDisplayIndex === 1 ? 0.5 : 0.85;
  const targetX = 0.5;

  const angleToWinner =
    winnerDisplayIndex === 0 ? 270 : winnerDisplayIndex === 2 ? 90 : 0;

  // 画面端から勝者へ向かうコイン
  const edgeOrigins = [
    { x: 0.1, y: 0.5, angle: 0 },
    { x: 0.9, y: 0.5, angle: 180 },
    { x: 0.5, y: 0.05, angle: 90 },
    { x: 0.5, y: 0.95, angle: 270 },
  ];

  edgeOrigins.forEach(({ x, y, angle }) => {
    confetti({
      particleCount: 25,
      angle,
      spread: 35,
      origin: { x, y },
      colors: COIN_COLORS,
      ticks: 120,
      gravity: 0.6,
      scalar: 1.4,
      drift: winnerDisplayIndex === 0 ? -0.5 : winnerDisplayIndex === 2 ? 0.5 : 0,
      shapes: ["circle"],
      startVelocity: 45,
    });
  });

  // 中央から勝者方向へ
  confetti({
    particleCount: 60,
    angle: angleToWinner,
    spread: 55,
    origin: { x: 0.5, y: 0.5 },
    colors: COIN_COLORS,
    ticks: 150,
    gravity: 0.4,
    scalar: 1.6,
    shapes: ["circle"],
    startVelocity: 55,
  });

  // 勝者位置でゴールドバースト
  setTimeout(() => {
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { x: targetX, y: targetY },
      colors: COIN_COLORS,
      ticks: 100,
      gravity: 0.3,
      scalar: 1.2,
      shapes: ["circle"],
    });
  }, 200);
}
