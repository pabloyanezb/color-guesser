import { clsx } from "clsx";
import {
  PLAYER_TAG_MAX_LENGTH,
  normalizePlayerTag,
} from "@/lib/validation";

interface PlayerTagBaseInputProps {
  value: string;
  onChange: (normalized: string) => void;
  className?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

export function PlayerTagBaseInput({
  value,
  onChange,
  className,
  inputRef,
  onClick,
  disabled,
}: PlayerTagBaseInputProps) {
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
