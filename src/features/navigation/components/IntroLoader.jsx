"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./IntroLoader.module.css";

export default function IntroLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const seenKey = "imazineus-home-intro-seen";
    if (pathname !== "/" || window.sessionStorage.getItem(seenKey)) {
      setVisible(false);
      return;
    }
    window.sessionStorage.setItem(seenKey, "1");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    let frame;
    let start;
    const duration = 2800;
    const animate = (time) => {
      if (start === undefined) start = time;
      const t = Math.min((time - start) / duration, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setProgress(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(animate);
      else window.setTimeout(() => setVisible(false), 500);
    };

    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname !== "/" || !visible) return null;

  return (
    <div className={`${styles.screen} ${progress > 25 ? styles.logoIn : ""} ${progress === 100 ? styles.exit : ""}`} aria-label="Loading website" role="status">
      <div className={styles.center}>
        <div className={styles.logo}>
          <img className={styles.word} src="/Imazine Us New Logo.png" alt="Imazine Us" />
        </div>
        <div className={styles.track}><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
      </div>
      <div className={styles.number}>{progress}<span>%</span></div>
    </div>
  );
}
