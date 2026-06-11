"use client";

import { clsx } from "clsx";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";
import { Form } from "@/components/ui/Form";
import { PLAYER_TAG_MAX_LENGTH, normalizePlayerTag } from "@/lib/validation";

interface SaveScoreFormProps {
  playerTag: string;
  onPlayerTagChange: (tag: string) => void;
  onSave: () => void;
  onSkip: () => void;
  showError: boolean;
  disabled?: boolean;
}

export function SaveScoreForm({
  playerTag,
  onPlayerTagChange,
  onSave,
  onSkip,
  showError,
  disabled,
}: SaveScoreFormProps) {
  return (
    <Form
      onSubmit={onSave}
      className="flex flex-col items-center mb-3"
    >
      <div className="w-full max-w-sm mx-auto">
        <TextInput
          value={playerTag}
          onChange={onPlayerTagChange}
          name="score-player"
          transform={normalizePlayerTag}
          maxLength={PLAYER_TAG_MAX_LENGTH}
          label="Save your score?"
          showError={showError}
          inputClassName={clsx(
            "w-full bg-white text-black text-center text-3xl font-black",
            "uppercase tracking-[0.55em] pl-[0.55em]",
            "border-0 border-b-4 focus:border-black py-2",
            showError ? "border-red-700" : "border-black",
          )}
        />
      </div>
      <div className="flex justify-center gap-6 mt-6">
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
    </Form>
  );
}
