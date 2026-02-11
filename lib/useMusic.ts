"use client";

import { useCallback, useEffect, useRef } from "react";
import { Howl } from "howler";

export function useMusic(src: string, volume = 1.0) {
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    soundRef.current = new Howl({
      src: [src],
      loop: true,
      volume,
      html5: true
    });

    return () => {
      soundRef.current?.unload();
      soundRef.current = null;
    };
  }, [src, volume]);

  const play = useCallback(() => {
    const sound = soundRef.current;
    if (!sound) {
      return;
    }

    if (!sound.playing()) {
      sound.play();
    }
  }, []);

  const stop = useCallback(() => {
    soundRef.current?.stop();
  }, []);

  return { play, stop };
}
