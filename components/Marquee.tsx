"use client";
import { useEffect, useRef, ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number; // pixels par seconde
}

export default function Marquee({ children, speed = 60 }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    let position = 0;
    let lastTime = performance.now();
    let running = true;

    const getWidth = () => content.scrollWidth / 2; // moitié car contenu dupliqué

    const animate = (now: number) => {
      if (!running) return;

      const delta = (now - lastTime) / 1000;
      lastTime = now;

      position -= speed * delta;

      const width = getWidth();
      if (width > 0 && Math.abs(position) >= width) {
        position += width;
      }

      content.style.transform = `translateX(${position}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    // Pause quand hors écran pour économiser les ressources
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!running) {
            running = true;
            lastTime = performance.now();
            rafRef.current = requestAnimationFrame(animate);
          }
        } else {
          running = false;
          cancelAnimationFrame(rafRef.current);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      io.disconnect();
    };
  }, [speed]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <div ref={contentRef} className="flex whitespace-nowrap will-change-transform">
        <div className="flex items-center gap-10 pr-10 flex-shrink-0">
          {children}
        </div>
        <div className="flex items-center gap-10 pr-10 flex-shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}