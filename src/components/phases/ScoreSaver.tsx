"use client";

import { clsx } from "clsx";
import { Button } from "@/components/ui/Button";
import { PlayerTagInput } from "@/components/ui/PlayerTagInput";
import { FieldError } from "@/components/ui/FieldError";

interface ScoreSaverProps {
  playerTag: string;
  onPlayerTagChange: (tag: string) => void;
  onSave: () => void;
  onSkip: () => void;
  showError: boolean;
  disabled?: boolean;
}

export function ScoreSaver({
  playerTag,
  onPlayerTagChange,
  onSave,
  onSkip,
  showError,
  disabled,
}: ScoreSaverProps) {
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
      className="flex flex-col items-center gap-6 mb-3"
    >
      <div className="w-full max-w-sm mx-auto">
        <p className="block text-sm font-bold uppercase tracking-wider mb-2">
          Save your score?
        </p>
        <PlayerTagInput
          value={playerTag}
          onChange={(normalized) => {
            onPlayerTagChange(normalized);
          }}
          className={clsx(
            "w-full bg-white text-black text-center text-3xl font-black",
            "uppercase tracking-[0.55em] pl-[0.55em]",
            "border-0 border-b-4 focus:border-black py-2",
            showError ? "border-red-700" : "border-black",
          )}
        />
        <FieldError show={showError} className="mt-1" />
      </div>
      <div className="flex justify-center gap-6">
        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={disabled}
        >
          ✓
        </Button>
        <Button
          type="button"
          onClick={onSkip}
          variant="primary"
          size="sm"
          disabled={disabled}
        >
          ✕
        </Button>
      </div>
    </form>
  );
}
