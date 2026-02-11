"use client";

import { motion } from "framer-motion";

type SceneTwoProps = {
  localProgress: number;
};

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SceneTwo({ localProgress }: SceneTwoProps) {
  const silhouetteOffset = 180 - localProgress * 140;

  return (
    <section className="scene-shell bg-gradient-to-b from-wine via-base to-black">
      <motion.div
        className="absolute left-1/2 top-1/2 h-[72vh] w-[42vw] max-w-[520px] rounded-full bg-bloodRose/18 blur-3xl"
        style={{ x: -silhouetteOffset - 260, y: "-50%" }}
        animate={{ filter: ["blur(80px)", "blur(94px)", "blur(80px)"] }}
        transition={{ duration: 5.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[72vh] w-[42vw] max-w-[520px] rounded-full bg-bloodRose/18 blur-3xl"
        style={{ x: silhouetteOffset - 260, y: "-50%" }}
        animate={{ filter: ["blur(90px)", "blur(100px)", "blur(90px)"] }}
        transition={{ duration: 6.3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.45 }
          }
        }}
        className="relative z-10 space-y-4 text-center"
      >
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            show: { opacity: 1, y: 0, transition: { duration: 1.4, ease: easing } }
          }}
          className="font-heading text-2xl tracking-cinematic text-white/85 md:text-4xl"
        >
          When eyes lock...
        </motion.p>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            show: { opacity: 1, y: 0, transition: { duration: 1.4, ease: easing } }
          }}
          className="font-heading text-2xl tracking-cinematic text-white/72 md:text-4xl"
        >
          The world disappears.
        </motion.p>
      </motion.div>
    </section>
  );
}
