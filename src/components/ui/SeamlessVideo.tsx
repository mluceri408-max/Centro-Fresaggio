"use client";

import { useRef, useEffect } from "react";

export default function SeamlessVideo({ src, className }: { src: string; className?: string }) {
  const aRef = useRef<HTMLVideoElement>(null);
  const bRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef<HTMLVideoElement | null>(null);
  const standbyRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const a = aRef.current;
    const b = bRef.current;
    if (!a || !b) return;

    activeRef.current = a;
    standbyRef.current = b;

    const advance = () => {
      const next = standbyRef.current!;
      const prev = activeRef.current!;
      // Swap refs before touching the DOM so re-entrant timeupdate events are ignored
      activeRef.current = next;
      standbyRef.current = prev;
      next.currentTime = 0;
      next.play().catch(() => {});
      prev.style.opacity = "0";
      next.style.opacity = "1";
      setTimeout(() => { prev.pause(); }, 300);
    };

    const onTimeUpdate = (e: Event) => {
      const video = e.currentTarget as HTMLVideoElement;
      if (video !== activeRef.current) return;
      if (video.duration && video.currentTime >= video.duration - 0.3) {
        advance();
      }
    };

    a.addEventListener("timeupdate", onTimeUpdate);
    b.addEventListener("timeupdate", onTimeUpdate);
    a.play().catch(() => {});

    return () => {
      a.removeEventListener("timeupdate", onTimeUpdate);
      b.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <video
        ref={aRef}
        src={src}
        muted
        playsInline
        preload="auto"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      <video
        ref={bRef}
        src={src}
        muted
        playsInline
        preload="auto"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0 }}
      />
    </div>
  );
}
