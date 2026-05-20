"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PlayerTagInput } from "@/components/ui/PlayerTagInput";
import { PLAYER_TAG_MIN_LENGTH } from "@/lib/validation";

interface PlayerNameEditorProps {
  activePlayerName: string;
  onChangePlayerName?: (name: string) => void;
}

export function PlayerNameEditor({
  activePlayerName,
  onChangePlayerName,
}: PlayerNameEditorProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [playerTag, setPlayerTag] = useState(activePlayerName);
  const [showTagError, setShowTagError] = useState(false);
  const canConfirm = playerTag.length >= PLAYER_TAG_MIN_LENGTH;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingName) {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(playerTag.length, playerTag.length);
    }
  }, [isEditingName, playerTag]);

  const handleStartEditing = () => {
    if (isEditingName) return;
    setPlayerTag(activePlayerName);
    setShowTagError(false);
    setIsEditingName(true);
  };

  return (
    <form
      className="fade-in flex flex-col items-end"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!isEditingName) {
          return;
        }
        if (playerTag.length < PLAYER_TAG_MIN_LENGTH) {
          setShowTagError(true);
          return;
        }
        onChangePlayerName?.(playerTag);
        setIsEditingName(false);
      }}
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

          <PlayerTagInput
            value={playerTag}
            onChange={(nextTag) => {
              setPlayerTag(nextTag);
              if (nextTag.length >= PLAYER_TAG_MIN_LENGTH) {
                setShowTagError(false);
              }
            }}
            onClick={(e) => e.stopPropagation()}
            inputRef={inputRef}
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

      <p
        className={clsx(
          "text-xs font-bold uppercase tracking-wider text-red-700",
          "transition-all duration-200 ease-out",
          showTagError
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-1 h-0 overflow-hidden",
        )}
      >
        Name required (3-4 letters or numbers)
      </p>
    </form>
  );
}
