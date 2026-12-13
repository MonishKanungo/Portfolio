"use client";
import styles from "./style.module.scss";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { slideUp } from "./anim";
import { usePreloader } from ".";
import { clearGestureFallback, stopJingle, tryPlayJingle } from "@/lib/netflix-jingle";

const STREAKS = Array.from({ length: 28 }, (_, i) => ({
  left: `${i * 3.6}%`,
  color: `hsl(${((i * 37) % 40) - 12} 92% 52%)`,
  delay: `${1.25 + (i % 7) * 0.06}s`,
}));

export default function Index() {
  const { bypassLoading } = usePreloader();
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    let active = true;
    tryPlayJingle(true).then((ok) => {
      if (active && !ok) setSoundBlocked(true);
    });
    return () => {
      active = false;
      clearGestureFallback();
    };
  }, []);

  const handleToggleSound = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (muted || soundBlocked) {
      setMuted(false);
      const ok = await tryPlayJingle(true);
      if (ok) setSoundBlocked(false);
      return;
    }
    stopJingle();
    setMuted(true);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    stopJingle();
    bypassLoading();
  };

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      onClick={() => {
        if (soundBlocked && !muted) {
          void tryPlayJingle(true).then((ok) => ok && setSoundBlocked(false));
        }
      }}
      className={styles.introduction}
    >
      <div className={styles.streaks} aria-hidden>
        {STREAKS.map((s, idx) => (
          <i
            key={idx}
            style={{
              left: s.left,
              background: s.color,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      <b className={styles.letter} aria-label="Loading Monish Kanungo Portfolio">
        M
      </b>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={handleToggleSound}
          className={styles.soundBtn}
          aria-label={muted ? "Turn sound on" : soundBlocked ? "Turn sound on" : "Mute sound"}
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 text-zinc-400" />
              <span>Sound Off</span>
            </>
          ) : soundBlocked ? (
            <>
              <Volume2 className="w-4 h-4 text-[#e50914] animate-pulse" />
              <span>Sound On</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#e50914]" />
              <span>Sound On</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className={styles.skipBtn}
        >
          Skip Intro
        </button>
      </div>
    </motion.div>
  );
}
