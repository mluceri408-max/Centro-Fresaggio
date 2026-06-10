"use client";

import { useRef, useEffect } from "react";

export default function SeamlessVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const play = () => {
      if (video.paused) video.play().catch(() => {});
    };

    // Seek back just before the end to avoid black flash
    const onTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 0.15) {
        video.currentTime = 0;
        play();
      }
    };

    // Fallback: restart on ended
    const onEnded = () => {
      video.currentTime = 0;
      play();
    };

    // Restart on stall or error
    const onStall = () => {
      video.load();
      play();
    };

    // Restart when tab becomes visible again
    const onVisibility = () => {
      if (!document.hidden) play();
    };

    // Restart when scrolled back into view
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) play(); },
      { threshold: 0.1 }
    );

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);
    video.addEventListener("stalled", onStall);
    video.addEventListener("suspend", play);
    video.addEventListener("pause", play);
    document.addEventListener("visibilitychange", onVisibility);
    observer.observe(video);

    play();

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("stalled", onStall);
      video.removeEventListener("suspend", play);
      video.removeEventListener("pause", play);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      playsInline
      className={className}
    />
  );
}
