"use client";

import { motion } from "framer-motion";

type SceneOneProps = {
  localProgress: number;
};

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

const textParent = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.55,
      delayChildren: 0.3
    }
  }
};

const textChild = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.8, ease: easing }
  }
};

export default function SceneOne({ localProgress }: SceneOneProps) {
  return (
    <section className="scene-shell bg-gradient-to-b from-black via-base to-wine">
      <motion.div
        className="absolute inset-0"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{ opacity: 0.45 + localProgress * 0.35 }}
      />
      <motion.div
        variants={textParent}
        initial="hidden"
        animate="show"
        className="relative z-10 space-y-5 text-center"
      >
        <motion.p variants={textChild} className="font-heading text-2xl tracking-cinematic text-white/92 md:text-5xl">
          Don&apos;t rush...
        </motion.p>
        <motion.p variants={textChild} className="font-heading text-xl tracking-cinematic text-white/74 md:text-4xl">
          Some moments deserve to melt.
        </motion.p>
      </motion.div>
    </section>
  );
}
