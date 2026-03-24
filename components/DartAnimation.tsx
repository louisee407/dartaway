"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

export interface DartAnimationProps {
  targetX: number;
  targetY: number;
  onLanded: () => void;
  isVisible: boolean;
}

const SIZE = 44; // dart SVG size in px

export default function DartAnimation({
  targetX,
  targetY,
  onLanded,
  isVisible,
}: DartAnimationProps) {
  const controls = useAnimation();
  const hasAnimated = useRef(false);
  const onLandedRef = useRef(onLanded);
  onLandedRef.current = onLanded;

  useEffect(() => {
    if (!isVisible) {
      hasAnimated.current = false;
      controls.set({ opacity: 0 });
      return;
    }
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    // Start: bottom-right corner of the viewport
    const startX = window.innerWidth - 60;
    const startY = window.innerHeight - 60;

    // Arc peak: pulled up above the midpoint
    const midX = startX * 0.35 + targetX * 0.65;
    const arcPeakY = Math.min(startY, targetY) - 200;

    // Single stable rotation — points dart tip toward the overall destination
    const flightAngle =
      Math.atan2(targetY - startY, targetX - startX) * (180 / Math.PI) + 90;

    const run = async () => {
      // Snap to start, invisible
      controls.set({
        x: startX,
        y: startY,
        rotate: flightAngle,
        opacity: 0,
      });

      // Flash in
      await controls.start({ opacity: 1, transition: { duration: 0.08 } });

      // ── Flight arc ────────────────────────────────────────────────────────
      await controls.start({
        x: [startX, midX, targetX],
        y: [startY, arcPeakY, targetY],
        // Rotation is fixed during flight — no unwanted spinning
        transition: {
          duration: 1.15,
          ease: "easeOut",
          times: [0, 0.52, 1],
        },
      });

      onLandedRef.current();
    };

    run();
  }, [isVisible, targetX, targetY, controls]);

  if (!isVisible) return null;

  return (
    <motion.div
      animate={controls}
      style={{
        // position: fixed — x/y are transforms from (0,0)
        // top/left offset by -SIZE/2 so that (x,y) == center of dart
        position: "fixed",
        top: -SIZE / 2,
        left: -SIZE / 2,
        width: SIZE,
        height: SIZE,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <DartSVG size={SIZE} />
    </motion.div>
  );
}

function DartSVG({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Tip */}
      <polygon points="22,1 26,13 18,13" fill="#f97316" />
      {/* Barrel */}
      <rect x="19" y="12" width="6" height="18" rx="2.5" fill="#cbd5e1" />
      <rect x="20.5" y="12" width="3" height="18" rx="1.5" fill="#94a3b8" />
      {/* Flights */}
      <polygon points="22,30 11,44 20,32" fill="#f97316" />
      <polygon points="22,30 33,44 24,32" fill="#ea580c" />
      {/* Center line */}
      <line x1="22" y1="13" x2="22" y2="30" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}
