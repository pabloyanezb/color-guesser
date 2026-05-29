"use client";

import { clsx } from "clsx";

interface FieldErrorProps {
  show: boolean;
  message?: string;
  className?: string;
}

export function FieldError({
  show,
  message = "Name required (3-4 letters or numbers)",
  className,
}: FieldErrorProps) {
  return (
    <p
      className={clsx(
        "text-xs font-bold uppercase tracking-wider text-red-700",
        "transition-all duration-200 ease-out",
        show
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-1 h-0 overflow-hidden",
        className,
      )}
    >
      { message }
    </p>
  );
}
