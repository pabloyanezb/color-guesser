import { clsx } from "clsx";
import {
  PLAYER_TAG_MAX_LENGTH,
  normalizePlayerTag,
} from "@/lib/validation";

interface PlayerTagInputProps {
  value: string;
  className?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  onChange: (normalized: string) => void;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
}

export function PlayerTagInput({
  value,
  onChange,
  className,
  inputRef,
  onClick,
  disabled,
}: PlayerTagInputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(normalizePlayerTag(e.target.value))}
      placeholder="NAME"
      className={clsx("outline-none", className)}
      maxLength={PLAYER_TAG_MAX_LENGTH}
      autoComplete="off"
      aria-label="Player name"
      ref={inputRef}
      onClick={onClick}
      disabled={disabled}
    />
  );
}
