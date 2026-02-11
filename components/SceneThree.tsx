"use client";

import { MouseEvent, useState } from "react";
import { motion } from "framer-motion";

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SceneThree() {
  const [intensity, setIntensity] = useState(0.35);

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);
    const normalized = Math.max(0, 1 - distance / 420);
    setIntensity(0.35 + normalized * 0.65);
  };

  return (
    <section onMouseMove={handleMove} className="scene-shell bg-gradient-to-b from-black via-base to-black">
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.14, 0.2, 0.14] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{ background: "radial-gradient(circle at center, rgba(177, 18, 38, 0.18), transparent 66%)" }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-14"
        animate={{ scale: [1, 1.017, 1] }}
        transition={{ duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <motion.svg
          width="520"
          height="220"
          viewBox="0 0 520 220"
          className="h-auto w-[82vw] max-w-[520px]"
          style={{ filter: `drop-shadow(0 0 ${26 * intensity}px rgba(177, 18, 38, ${0.75 * intensity}))` }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: easing }}
          aria-hidden
        >
          <motion.g
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <path
              d="M132 60 C 152 42, 192 42, 212 60 C 222 70, 228 86, 222 98 C 216 112, 196 120, 178 116"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M178 116 C 168 126, 164 142, 164 166 C 164 192, 164 208, 164 214"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M144 150 L 164 160"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M190 150 L 164 160"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="182" cy="82" r="3" fill="rgba(255,255,255,0.85)" />
            <path
              d="M162 92 C 168 98, 176 98, 182 92"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.2 }}
          >
            <path
              d="M388 60 C 368 42, 328 42, 308 60 C 298 70, 292 86, 298 98 C 304 112, 324 120, 342 116"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M342 116 C 352 126, 356 142, 356 166 C 356 192, 356 208, 356 214"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M376 150 L 356 160"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M330 150 L 356 160"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="338" cy="82" r="3" fill="rgba(255,255,255,0.85)" />
            <path
              d="M358 92 C 352 98, 344 98, 338 92"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </motion.g>
        </motion.svg>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: easing }}
          className="font-heading text-center text-2xl tracking-cinematic text-white/84 md:text-4xl"
        >
          Can you feel how close we are?
        </motion.p>
      </motion.div>
    </section>
  );
}
