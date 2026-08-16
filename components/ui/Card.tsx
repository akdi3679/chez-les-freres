import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg" | "none";
}

export default function Card({ children, className = "", hover = true, padding = "md" }: CardProps) {
  const paddings = {
    none: "",
    sm: "p-6",
    md: "p-8",
    lg: "p-12",
  };

  return (
    <div
      className={`bg-surface border border-border rounded-3xl ${paddings[padding]} ${
        hover ? "hover:border-border-hover hover:bg-surface-hover transition-all duration-200" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}