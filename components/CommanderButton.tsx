"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const items = ["tacos", "sandwich", "kebab", "burger"];

interface Props {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

export default function CommanderButton({ size = "md", animated = true }: Props) {
  const [itemIndex, setItemIndex] = useState(-1); // -1 = juste "Commander"
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!animated) return;
    let timer: ReturnType<typeof setTimeout>;

    if (isPaused) {
      timer = setTimeout(() => setIsPaused(false), 40000);
    } else {
      timer = setTimeout(() => {
        if (itemIndex === items.length - 1) {
          setItemIndex(-1); // retour à juste "Commander"
          setIsPaused(true);
        } else {
          setItemIndex(itemIndex + 1);
        }
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [itemIndex, isPaused, animated]);

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
    xl: "px-10 py-5 text-xl rounded-2xl",
  };

  const currentItem = itemIndex >= 0 ? items[itemIndex] : null;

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
      {/* "Commander" reste statique, aucune animation */}
      <span className="whitespace-nowrap">Commander</span>

      {/* Seul l'item du menu apparaît avec slide */}
      {animated && currentItem && (
        <span className="inline-flex overflow-hidden">
          <span key={itemIndex} className="commander-slide whitespace-nowrap">
            {currentItem}
          </span>
        </span>
      )}

      <ArrowRight size={20} className="flex-shrink-0" />
    </Link>
  );
}