import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  icon,
  fullWidth = false,
}: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200";

  const variants = {
    primary: "bg-primary text-bg font-bold hover:bg-primary-hover hover:shadow-glow",
    secondary: "bg-surface text-cream border border-border hover:border-border-hover hover:bg-surface-hover",
    ghost: "text-cream hover:text-primary",
    outline: "border-2 border-primary text-primary font-bold hover:bg-primary hover:text-bg",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
    xl: "px-10 py-5 text-xl rounded-2xl",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if (href) {
    return <a href={href} className={classes}>{icon}{children}</a>;
  }
  return <button onClick={onClick} className={classes}>{icon}{children}</button>;
}