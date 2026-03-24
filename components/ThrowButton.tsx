"use client";

import { motion } from "framer-motion";

export interface ThrowButtonProps {
  onThrow: () => void;
  isAnimating: boolean;
  disabled: boolean;
}

export default function ThrowButton({ onThrow, isAnimating, disabled }: ThrowButtonProps) {
  const isDisabled = isAnimating || disabled;

  return (
    <div className="relative flex items-center justify-center">
      {/* ── Pulse ring (idle only) ─────────────────────────────────────── */}
      {!isDisabled && (
        <motion.span
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(249,115,22,0.35) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.55, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* ── Button ────────────────────────────────────────────────────── */}
      <motion.button
        onClick={isDisabled ? undefined : onThrow}
        disabled={isDisabled}
        whileHover={isDisabled ? {} : { scale: 1.07 }}
        whileTap={isDisabled ? {} : { scale: 0.93 }}
        transition={{ type: "spring", stiffness: 380, damping: 18 }}
        className="relative px-10 py-4 rounded-full font-bold text-white text-lg
          select-none outline-none focus-visible:ring-2 focus-visible:ring-orange-400
          disabled:cursor-not-allowed"
        style={{
          background: isDisabled
            ? "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)"
            : "linear-gradient(135deg, #f97316 0%, #f43f5e 100%)",
          boxShadow: isDisabled
            ? "none"
            : "0 0 24px rgba(249,115,22,0.45), 0 8px 24px rgba(244,63,94,0.3)",
          transition: "background 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Glow overlay on hover */}
        {!isDisabled && (
          <motion.span
            className="absolute inset-0 rounded-full pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)",
            }}
          />
        )}

        <span className="relative z-10">
          {isAnimating ? "⏳ En vol…" : "🎯 Lancer la fléchette !"}
        </span>
      </motion.button>
    </div>
  );
}
