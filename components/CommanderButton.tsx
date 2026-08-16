"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const labels = [
  "Commander",
  "Commander tacos",
  "Commander sandwich",
  "Commander kebab",
  "Commander burger",
];

interface Props {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

export default function CommanderButton({ size = "md", animated = true }: Props) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!animated) return;
    let timer: ReturnType<typeof setTimeout>;

    if (isPaused) {
      // After completing the full cycle → wait 40s before restarting
      timer = setTimeout(() => setIsPaused(false), 40000);
    } else {
      // Each item shows for 2 seconds
      timer = setTimeout(() => {
        if (index === labels.length - 1) {
          setIndex(0);
          setIsPaused(true);
        } else {
          setIndex(index + 1);
        }
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [index, isPaused, animated]);

  const label = animated ? labels[index] : "Commander";
  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
    xl: "px-10 py-5 text-xl rounded-2xl",
  };

  return (
    <Link
      href="/commander"
      className={`
        inline-flex items-center justify-center gap-2
        bg-primary text-bg font-bold
        hover:bg-primary-hover hover:shadow-glow
        transition-all duration-300
        ${sizes[size]}
      `}
    >
      {animated ? (
        <span className="inline-flex overflow-hidden">
          <span key={index} className="commander-slide whitespace-nowrap">{label}</span>
        </span>
      ) : (
        <span className="whitespace-nowrap">{label}</span>
      )}
      <ArrowRight size={20} className="flex-shrink-0" />
    </Link>
  );
}