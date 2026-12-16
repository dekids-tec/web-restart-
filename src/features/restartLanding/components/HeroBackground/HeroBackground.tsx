"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroBackground.module.css";

export function HeroBackground() {
  const [videoFailed, setVideoFailed] = useState(false);
  const [playBlocked, setPlayBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playPending = useRef(false);

  const tryPlay = useCallback((userInitiated = false) => {
    const video = videoRef.current;
    if (!video || (playPending.current && !userInitiated) || !video.paused) return;
    video.muted = true;
    video.defaultMuted = true;
    playPending.current = true;
    void video.play().then(() => setPlayBlocked(false)).catch(() => {
      if (video.paused && !video.error) setPlayBlocked(true);
    }).finally(() => { playPending.current = false; });
  }, []);

  useEffect(() => {
    tryPlay();
    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      if (video && video.paused && !video.error) setPlayBlocked(true);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [tryPlay]);

  useEffect(() => {
    if (!playBlocked) return;
    const retry = () => tryPlay(true);
    window.addEventListener("pointerdown", retry);
    window.addEventListener("keydown", retry);
    return () => {
      window.removeEventListener("pointerdown", retry);
      window.removeEventListener("keydown", retry);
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
          className={playBlocked ? styles.paused : undefined}
          poster="/assets/restart-hero-primer-fotograma.jpg"
          onError={() => setVideoFailed(true)}
          onCanPlay={() => tryPlay()}
          onPlaying={() => setPlayBlocked(false)}
          src="/assets/restart-hero-web-loop.mp4"
        />
      )}
      {playBlocked && !videoFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.animatedFallback} src="/assets/restart-hero-respaldo.gif" alt="" width="360" height="202" />
      )}
      {playBlocked && !videoFailed && (
        <button type="button" className={styles.play} onClick={() => tryPlay(true)}>Reproducir video</button>
      )}
    </div>
  );
}
