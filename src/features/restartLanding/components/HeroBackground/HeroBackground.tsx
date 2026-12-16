"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroBackground.module.css";

export function HeroBackground() {
  const [videoFailed, setVideoFailed] = useState(false);
  const [playBlocked, setPlayBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const tryPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    void video.play().then(() => setPlayBlocked(false)).catch(() => {
      if (video.paused && !video.error) setPlayBlocked(true);
    });
  }, []);

  useEffect(() => {
    tryPlay();
    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      if (video?.paused && !video.error) setPlayBlocked(true);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [tryPlay]);

  useEffect(() => {
    if (!playBlocked) return;
    window.addEventListener("pointerdown", tryPlay);
    window.addEventListener("keydown", tryPlay);
    return () => {
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("keydown", tryPlay);
    };
  }, [playBlocked, tryPlay]);

  return (
    <div className={styles.background}>
      {/* The image remains underneath if the video cannot load or play. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/portada-nuevas-oportunidades.jpg" alt="" width="1024" height="1536" fetchPriority="high" />
      {!videoFailed && (
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/portada-nuevas-oportunidades.jpg"
          onError={() => setVideoFailed(true)}
          onCanPlay={tryPlay}
          onPlaying={() => setPlayBlocked(false)}
          src="/assets/restart-hero-web-loop.mp4"
        />
      )}
      {playBlocked && !videoFailed && (
        <button type="button" className={styles.play} onClick={tryPlay}>Reproducir video</button>
      )}
    </div>
  );
}
