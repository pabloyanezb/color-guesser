"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";
import { Form } from "@/components/ui/Form";
import {
  PLAYER_TAG_MAX_LENGTH,
  PLAYER_TAG_MIN_LENGTH,
  getPlayerTagError,
  normalizePlayerTag,
} from "@/lib/validation";

interface PlayerNameFieldProps {
  activePlayerName: string;
  onChangePlayerName?: (name: string) => void;
}

export function PlayerNameField({
  activePlayerName,
  onChangePlayerName,
}: PlayerNameFieldProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const [nameDraft, setNameDraft] = useState(activePlayerName);

  const tagError = getPlayerTagError(nameDraft);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const shouldShowError = hasSubmitted && !!tagError;

  const canConfirm = nameDraft.length >= PLAYER_TAG_MIN_LENGTH;

  useEffect(() => {
    if (isEditingName) {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(nameDraft.length, nameDraft.length);
    }
  }, [isEditingName, nameDraft]);

  const handleStartEditing = () => {
    if (isEditingName) return;
    setNameDraft(activePlayerName);
    setHasSubmitted(false);
    setIsEditingName(true);
  };

  const handleSubmit = () => {
    if (!isEditingName) return;
    setHasSubmitted(true);
    if (tagError) return;
    onChangePlayerName?.(nameDraft);
    setIsEditingName(false);
    setHasSubmitted(false);
  };

  return (
    <Form
      onSubmit={handleSubmit}
      error={tagError}
      showError={shouldShowError}
      className="fade-in flex flex-col items-end"
    >
      <div
        onClick={handleStartEditing}
        className={clsx(
          "flex items-center whitespace-pre-wrap transition-all duration-200 ease-out",
          !isEditingName && "cursor-pointer hover:text-zinc-600",
        )}
      >
        <span className="text-md font-bold uppercase tracking-widest underline underline-offset-4 py-2">Player: </span>

        <div className="relative w-12">
          <button
            type="button"
            className={clsx(
              "absolute inset-0 text-left text-md font-bold uppercase tracking-widest cursor-pointer",
              "underline underline-offset-4 transition-all duration-200 ease-out",
              isEditingName
                ? "opacity-0 -translate-x-1 pointer-events-none"
                : "opacity-100 translate-x-0",
            )}
          >
            {activePlayerName || "Set Name"}
          </button>

          <TextInput
            value={nameDraft}
            onChange={setNameDraft}
            transform={normalizePlayerTag}
            maxLength={PLAYER_TAG_MAX_LENGTH}
            onClick={(e) => e.stopPropagation()}
            ref={inputRef}
            className={clsx(
              "bg-transparent text-md font-bold uppercase tracking-widest",
              "underline underline-offset-4 w-full",
              "transition-all duration-200 ease-out",
              isEditingName
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-1 pointer-events-none",
            )}
          />
        </div>

        <div
          className={clsx(
            "overflow-hidden transition-all duration-200 ease-out",
            isEditingName && canConfirm
              ? "ml-2 w-7 opacity-100 translate-x-0"
              : "ml-0 w-0 opacity-0 translate-x-2",
          )}
        >
          <Button
            size="xs"
            variant="primary"
            type="submit"
            className={isEditingName && canConfirm ? "" : "pointer-events-none"}
          >
            ✓
          </Button>
        </div>
      </div>
    </Form>
  );
}
