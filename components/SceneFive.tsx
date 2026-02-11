"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SceneFive() {
  const [finale, setFinale] = useState(false);

  return (
    <section className="scene-shell bg-black">
      <AnimatePresence mode="wait">
        {!finale ? (
          <motion.div
            key="tease"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1, ease: easing } }}
            className="relative z-10 flex flex-col items-center gap-12"
          >
            <div className="h-[1px] w-[360px] max-w-[74vw] bg-bloodRose/45" aria-hidden />
            <p className="font-heading text-center text-2xl tracking-cinematic text-white/83 md:text-4xl">
              If I leaned in just a little closer...
            </p>
            <motion.button
              type="button"
              onClick={() => setFinale(true)}
              whileHover={{ scale: 1.03, boxShadow: "0 0 34px rgba(177, 18, 38, 0.5)" }}
              transition={{ duration: 0.5, ease: easing }}
              className="border border-bloodRose/70 bg-bloodRose/12 px-10 py-4 font-heading text-xs uppercase tracking-[0.34em] text-white"
            >
              Come a little closer
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="finale"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black"
          >
            <div className="relative flex w-full flex-col items-center justify-center gap-8">
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.6, ease: easing }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(177,18,38,0.35),_transparent_58%)]" />
                <motion.div
                  className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bloodRose/30 blur-3xl"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.6, 0.35] }}
                  transition={{ duration: 5, repeat: Infinity, ease: easing }}
                />
              </motion.div>

              <motion.svg
                width="560"
                height="260"
                viewBox="0 0 560 260"
                className="w-[86vw] max-w-[560px]"
                aria-hidden
              >
                <motion.g
                  initial={{ opacity: 0, y: 8, x: -26 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 2.6, ease: easing }}
                >
                  <motion.path
                    d="M170 62 C 190 44, 230 44, 250 62 C 260 72, 266 88, 260 100 C 254 114, 234 122, 216 118"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M216 118 C 206 128, 202 144, 202 168 C 202 198, 202 218, 202 238"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M182 152 L 202 162"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M228 152 L 202 162"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.circle
                    cx="220"
                    cy="84"
                    r="3"
                    fill="rgba(255,255,255,0.85)"
                  />
                  <motion.path
                    d="M200 94 C 206 100, 214 100, 220 94"
                    fill="none"
                    stroke="rgba(255,255,255,0.85)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </motion.g>

                <motion.g
                  initial={{ opacity: 0, y: 8, x: 26 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 2.6, ease: easing, delay: 0.15 }}
                >
                  <motion.path
                    d="M390 62 C 370 44, 330 44, 310 62 C 300 72, 294 88, 300 100 C 306 114, 326 122, 344 118"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M344 118 C 354 128, 358 144, 358 168 C 358 198, 358 218, 358 238"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M378 152 L 358 162"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M332 152 L 358 162"
                    fill="none"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.circle
                    cx="340"
                    cy="84"
                    r="3"
                    fill="rgba(255,255,255,0.85)"
                  />
                  <motion.path
                    d="M360 94 C 354 100, 346 100, 340 94"
                    fill="none"
                    stroke="rgba(255,255,255,0.85)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </motion.g>

                <motion.circle
                  cx="280"
                  cy="120"
                  r="14"
                  fill="rgba(255,120,140,0.9)"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [0.5, 1.05, 0.9], opacity: [0, 1, 0.7] }}
                  transition={{ duration: 1.8, ease: easing, delay: 1.2 }}
                />
                <motion.circle
                  cx="280"
                  cy="120"
                  r="34"
                  fill="rgba(255,120,140,0.25)"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.6, 1.2, 1], opacity: [0, 0.5, 0.2] }}
                  transition={{ duration: 2.6, ease: easing, delay: 1.2 }}
                />
                <motion.path
                  d="M280 106 C 270 96, 252 100, 252 116 C 252 132, 270 138, 280 150 C 290 138, 308 132, 308 116 C 308 100, 290 96, 280 106 Z"
                  fill="rgba(255,120,140,0.9)"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.6, 1, 0.9], opacity: [0, 1, 0.7] }}
                  transition={{ duration: 1.8, ease: easing, delay: 1.2 }}
                />
              </motion.svg>

              <motion.p
                className="font-heading text-center text-xl tracking-cinematic text-white/85 md:text-3xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, ease: easing, delay: 1.4 }}
              >
                The space between us disappears.
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
