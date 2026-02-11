"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

type PasswordGateProps = {
  onUnlock: () => void;
};

const PASSWORD = "you";
const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];
const hints = [
  "Say it softly, Cause it's who I love.",
  "It is who this was made for.",
  "it's meant to be mine.",
];
const kissSvg = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
     <g fill="none" stroke="#ff5a7a" stroke-width="6" stroke-linecap="round">
       <path d="M22 48c8-10 24-10 32 0" />
       <path d="M66 48c8-10 24-10 32 0" />
       <path d="M28 66c10 12 28 12 38 0" />
       <path d="M60 66c10 12 28 12 38 0" />
       <path d="M38 86c8 8 20 8 28 0" />
     </g>
   </svg>`
)}`;
const kissParticles = [
  { top: "12%", left: "14%", size: 120, delay: 0.1 },
  { top: "18%", left: "68%", size: 140, delay: 0.5 },
  { top: "34%", left: "80%", size: 110, delay: 0.9 },
  { top: "40%", left: "42%", size: 120, delay: 0.15 },
  { top: "46%", left: "6%", size: 90, delay: 0.8 },
  { top: "58%", left: "10%", size: 150, delay: 0.3 },
  { top: "66%", left: "72%", size: 130, delay: 0.7 },
  { top: "78%", left: "28%", size: 100, delay: 0.2 },
  { top: "82%", left: "84%", size: 110, delay: 0.4 },
  { top: "24%", left: "36%", size: 90, delay: 0.6 },
];

export default function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (value.trim().toLowerCase() === PASSWORD) {
      onUnlock();
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setFeedback(nextAttempts < 3 ? "Not quite. Try again." : "Close. Breathe and try once more.");
    setShake(true);
    window.setTimeout(() => setShake(false), 380);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: easing } }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,85,120,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(255,205,160,0.16),_transparent_60%)]" />
        <motion.div
          className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-bloodRose/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: easing }}
        />
        {kissParticles.map((kiss, index) => (
          <motion.div
            key={`kiss-${index}`}
            className="absolute opacity-70 drop-shadow-[0_10px_18px_rgba(255,72,112,0.35)]"
            style={{
              top: kiss.top,
              left: kiss.left,
              width: `${kiss.size}px`,
              height: `${kiss.size}px`,
              backgroundImage: `url(${kissSvg})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
            }}
            animate={{ y: [0, -16, 0], rotate: [0, -6, 4, 0], opacity: [0.55, 0.85, 0.6] }}
            transition={{ duration: 6 + index, delay: kiss.delay, repeat: Infinity, ease: easing }}
          />
        ))}
        {/* images removed per request */}
      </div>
      <motion.form
        onSubmit={handleSubmit}
        animate={shake ? { x: [0, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 w-[92%] max-w-xl space-y-5"
      >
        <div className="space-y-2 text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easing }}
            className="font-heading text-xs uppercase tracking-[0.48em] text-white/70"
          >
            For our moment
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easing, delay: 0.08 }}
            className="text-3xl font-semibold text-white sm:text-4xl"
          >
            Say the word
          </motion.h1>
          <p className="text-xs text-white/50">
            Attempts: {attempts}
          </p>
        </div>
        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute -inset-4 rounded-full border border-bloodRose/30 blur-2xl"
            animate={{ opacity: [0.2, 0.55, 0.2], scale: [1, 1.08, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: easing }}
          />
          <input
            type="password"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Enter the moment"
            className="relative w-full border border-bloodRose/30 bg-black/70 px-6 py-4 text-center text-sm tracking-[0.24em] text-white outline-none transition-all duration-700 ease-cinematic placeholder:text-white/35 focus:border-bloodRose focus:shadow-romantic"
          />
        </div>
        <div className="space-y-3">
          <button
            type="submit"
            className="w-full border border-bloodRose/60 bg-bloodRose/15 px-6 py-4 font-heading text-xs uppercase tracking-[0.34em] text-white transition-all duration-700 ease-cinematic hover:bg-bloodRose/30 hover:shadow-romantic"
          >
            Unlock
          </button>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-white/50">
            <button
              type="button"
              onClick={() => {
                setShowHint((prev) => {
                  const next = !prev;
                  if (next) {
                    setHintIndex(Math.min(attempts, hints.length - 1));
                  }
                  return next;
                });
              }}
              className="transition-colors duration-500 ease-cinematic hover:text-white"
            >
              Whisper a hint
            </button>
            <button
              type="button"
              onClick={() => {
                setValue("");
                setFeedback("");
              }}
              className="transition-colors duration-500 ease-cinematic hover:text-white"
            >
              Reset
            </button>
          </div>
        </div>
        {feedback ? (
          <p className="text-center text-xs text-white/60">{feedback}</p>
        ) : null}
        {showHint ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easing }}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-xs text-white/70"
          >
            {hints[hintIndex]}
          </motion.div>
        ) : null}
      </motion.form>
    </motion.div>
  );
}
