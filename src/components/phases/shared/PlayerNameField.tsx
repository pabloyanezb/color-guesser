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
      className="fade-in flex flex-col items-end"
    >
      <div
        className={clsx("flex items-baseline", !isEditingName && "cursor-pointer")}
        onClick={!isEditingName ? handleStartEditing : undefined}
      >
        <TextInput
          prefix="Player: "
          name="start-player"
          value={isEditingName ? nameDraft : activePlayerName}
          onChange={setNameDraft}
          transform={normalizePlayerTag}
          maxLength={PLAYER_TAG_MAX_LENGTH}
          showError={shouldShowError}
          error={tagError}
          inputRef={inputRef}
          className="w-min"
          innerClassName="py-2"
          inputClassName={clsx(
            "bg-transparent text-md font-bold uppercase tracking-widest underline underline-offset-4 border-0 p-0",
            isEditingName ?  "w-[5ch]" : `w-[${activePlayerName.length}ch] cursor-pointer`,
          )}
          readOnly={!isEditingName}
        />

        <div
          onClick={(e) => e.stopPropagation()}
          className={clsx(
            "overflow-hidden transition-all duration-200 ease-out",
            isEditingName && canConfirm
              ? "ml-2 w-7 opacity-100"
              : "ml-0 w-0 opacity-0",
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
