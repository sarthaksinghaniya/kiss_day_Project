"use client";

import { useMemo } from "react";

type KissDrop = {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  symbol: string;
};

export default function BackgroundParticles() {
  const kisses = useMemo<KissDrop[]>(() => {
    const symbols = ["💋", "🌸", "🌷", "🌺"];
    return Array.from({ length: 28 }, (_, id) => ({
      id,
      left: `${Math.random() * 100}%`,
      size: 9 + Math.random() * 10,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 6,
      drift: -20 + Math.random() * 40,
      symbol: symbols[id % symbols.length]
    }));
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {kisses.map((kiss) => (
        <span
          key={kiss.id}
          className="kiss-drop"
          style={{
            left: kiss.left,
            fontSize: `${kiss.size}px`,
            animationDuration: `${kiss.duration}s`,
            animationDelay: `${kiss.delay}s`,
            transform: `translate3d(${kiss.drift}px, -20vh, 0)`,
            opacity: 0.22
          }}
        >
          {kiss.symbol}
        </span>
      ))}
      <style jsx global>{`
        .kiss-drop {
          position: absolute;
          top: 0;
          color: rgba(255, 255, 255, 0.5);
          filter: blur(0.4px);
          animation-name: kiss-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes kiss-fall {
          0% {
            transform: translate3d(0, -20vh, 0) scale(0.85);
            opacity: 0.15;
          }
          40% {
            opacity: 0.35;
          }
          100% {
            transform: translate3d(0, 120vh, 0) scale(1.05);
            opacity: 0.05;
          }
        }
      `}</style>
    </div>
  );
}
