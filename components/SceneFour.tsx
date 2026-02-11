"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type SceneFourProps = {
  localProgress: number;
  active: boolean;
};

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SceneFour({ localProgress, active }: SceneFourProps) {
  const [showBurn, setShowBurn] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowBurn(false);
      return;
    }

    if (localProgress >= 0.92) {
      const timer = window.setTimeout(() => setShowBurn(true), 1500);
      return () => window.clearTimeout(timer);
    }

    setShowBurn(false);
  }, [active, localProgress]);

  const offset = Math.max(3, 144 - localProgress * 141);

  return (
    <section className="scene-shell bg-black">
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: showBurn ? [0.38, 0.56, 0.38] : 0.24 }}
        transition={{ duration: 1.1, repeat: showBurn ? Number.POSITIVE_INFINITY : 0, ease: "easeInOut" }}
        style={{ background: "radial-gradient(circle at center, rgba(177, 18, 38, 0.36), transparent 68%)" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-12">
        <svg width="520" height="210" viewBox="0 0 520 210" className="h-auto w-[84vw] max-w-[560px]" aria-hidden>
          <motion.g
            animate={{ x: -offset }}
            transition={{ duration: 0.55, ease: easing }}
          >
            <path
              d="M140 58 C 160 40, 200 40, 220 58 C 230 68, 236 84, 230 96 C 224 110, 204 118, 186 114"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M186 114 C 176 124, 172 140, 172 164 C 172 190, 172 204, 172 210"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M152 148 L 172 158"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M198 148 L 172 158"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="190" cy="80" r="3" fill="rgba(255,255,255,0.85)" />
            <path
              d="M170 90 C 176 96, 184 96, 190 90"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            animate={{ x: offset }}
            transition={{ duration: 0.55, ease: easing }}
          >
            <path
              d="M380 58 C 360 40, 320 40, 300 58 C 290 68, 284 84, 290 96 C 296 110, 316 118, 334 114"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M334 114 C 344 124, 348 140, 348 164 C 348 190, 348 204, 348 210"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M368 148 L 348 158"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M322 148 L 348 158"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="330" cy="80" r="3" fill="rgba(255,255,255,0.85)" />
            <path
              d="M350 90 C 344 96, 336 96, 330 90"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: easing }}
          className="font-heading text-3xl tracking-cinematic text-white/86 md:text-5xl"
        >
          Not yet...
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: showBurn ? 1 : 0 }}
          transition={{ duration: 1.3, ease: easing }}
          className="font-heading text-2xl tracking-cinematic text-bloodRose/92 md:text-4xl"
        >
          Let it burn.
        </motion.p>
      </div>
    </section>
  );
}
