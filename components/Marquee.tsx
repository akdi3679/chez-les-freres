"use client";
import { useEffect, useRef, useState, ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number; // pixels par seconde
}

export default function Marquee({ children, speed = 60 }: MarqueeProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const updateDuration = () => {
      const el = contentRef.current;
      if (!el) return;
      const width = el.scrollWidth; // largeur d'une copie
      const d = width / speed;
      setDuration(d);
    };
    updateDuration();
    window.addEventListener("resize", updateDuration);
    return () => window.removeEventListener("resize", updateDuration);
  }, [speed]);

  return (
    <div className="overflow-hidden">
      <div
        className="flex whitespace-nowrap marquee-track"
        style={{ animationDuration: duration > 0 ? `${duration}s` : "0s" }}
      >
        <div ref={contentRef} className="flex items-center gap-10 pr-10 flex-shrink-0">
          {children}
        </div>
        <div className="flex items-center gap-10 pr-10 flex-shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}