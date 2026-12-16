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

  useEffect(() => {
    const startFromHint = () => tryPlay(true);
    window.addEventListener("restart-hero-play", startFromHint);
    return () => window.removeEventListener("restart-hero-play", startFromHint);
  }, [tryPlay]);

  return (
    <div className={styles.background}>
      {/* The first frame remains visible if the video cannot load. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/restart-hero-primer-fotograma.jpg" alt="" width="1280" height="720" fetchPriority="high" />
      {!videoFailed && (
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/restart-hero-primer-fotograma.jpg"
          onError={() => setVideoFailed(true)}
          onCanPlay={() => tryPlay()}
          onPlaying={() => setPlayBlocked(false)}
          src="/assets/restart-hero-web-loop.mp4"
        />
      )}
    </div>
  );
}
