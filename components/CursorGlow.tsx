"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -300, y: -300 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-20 h-[420px] w-[420px] rounded-full mix-blend-screen"
      animate={{ x: position.x - 210, y: position.y - 210 }}
      transition={{ type: "spring", stiffness: 80, damping: 22, mass: 0.7 }}
      style={{
        background:
          "radial-gradient(circle, rgba(177,18,38,0.25) 0%, rgba(177,18,38,0.1) 32%, rgba(177,18,38,0) 68%)"
      }}
    />
  );
}
