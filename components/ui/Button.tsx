import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "accent" | "outline" | "ghost";
type Size = "md" | "lg";

interface ButtonProps {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Native button props (only used when no href is provided). */
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "submit",
  disabled = false,
  onClick,
}: ButtonProps) {
  const cls = [
    styles.btn,
    styles[variant],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return (
        <a className={cls} href={href} onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link className={cls} href={href} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button
      className={cls}
      type={type}
      disabled={disabled}
      aria-busy={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
