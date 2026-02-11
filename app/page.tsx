"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import PasswordGate from "../components/PasswordGate";
import SceneOne from "../components/SceneOne";
import SceneTwo from "../components/SceneTwo";
import SceneThree from "../components/SceneThree";
import SceneFour from "../components/SceneFour";
import SceneFive from "../components/SceneFive";
import CursorGlow from "../components/CursorGlow";
import BackgroundParticles from "../components/BackgroundParticles";
import { useMusic } from "../lib/useMusic";

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

type SceneContext = {
  localProgress: number;
  active: boolean;
};

export default function HomePage() {
  const [unlocked, setUnlocked] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [localProgress, setLocalProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const { play, stop } = useMusic("/peeloon.mpeg", 0.3);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (unlocked) {
      play();
    }

    return () => stop();
  }, [play, stop, unlocked]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!unlocked) {
      return;
    }

    const scaled = Math.min(4.999, Math.max(0, value * 5));
    const idx = Math.floor(scaled);
    setSceneIndex(idx);
    setLocalProgress(scaled - idx);
  });

  const sceneContext = useMemo<SceneContext>(
    () => ({
      localProgress,
      active: unlocked
    }),
    [localProgress, unlocked]
  );

  return (
    <main className="relative min-h-screen bg-base text-white">
      <AnimatePresence>
        {!unlocked && <PasswordGate onUnlock={() => setUnlocked(true)} />}
      </AnimatePresence>

      {unlocked && (
        <div className="vignette relative">
          <CursorGlow />
          <BackgroundParticles />
          <div className="grain" />

          <div className="h-[500vh]">
            <div className="sticky top-0 h-screen">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sceneIndex}
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 1.25, ease: easing }}
                  className="h-full"
                >
                  {sceneIndex === 0 && <SceneOne localProgress={sceneContext.localProgress} />}
                  {sceneIndex === 1 && <SceneTwo localProgress={sceneContext.localProgress} />}
                  {sceneIndex === 2 && <SceneThree />}
                  {sceneIndex === 3 && (
                    <SceneFour
                      localProgress={sceneContext.localProgress}
                      active={sceneContext.active}
                    />
                  )}
                  {sceneIndex === 4 && <SceneFive />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


