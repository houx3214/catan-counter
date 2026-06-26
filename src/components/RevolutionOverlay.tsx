"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

type RevolutionOverlayProps = {
  show: boolean;
  playerName: string;
  onComplete: () => void;
};

export function RevolutionOverlay({
  show,
  playerName,
  onComplete,
}: RevolutionOverlayProps) {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="revolution-shake fixed inset-0 z-50 flex flex-col items-center justify-center bg-red-950/90 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -5 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="text-center"
          >
            <p className="revolution-text text-6xl font-black tracking-widest text-red-500 sm:text-8xl">
              REVOLUTION
            </p>
            <p className="mt-4 text-2xl font-bold text-red-300">革命</p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-lg text-amber-200"
            >
              農奴 <span className="font-bold text-white">{playerName}</span> が
              <br />
              領主の座を奪取した！！
            </motion.p>
          </motion.div>

          {/* 赤いフラッシュ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0, 0.4, 0] }}
            transition={{ duration: 1.5, repeat: 2 }}
            className="pointer-events-none absolute inset-0 bg-red-600/30"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
