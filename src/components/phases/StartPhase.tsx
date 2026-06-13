import type { StartPhaseProps } from "@/types";
import { Button } from "@/components/ui/Button";
import { PlayerNameField } from "@/components/phases/shared/PlayerNameField";

export function StartPhase({
  onStart,
  onViewHighScores,
  activePlayerName = "",
  onChangePlayerName,
}: StartPhaseProps) {
  return (
    <>
      {onViewHighScores && (
        <button
          type="button"
          onClick={onViewHighScores}
          className="fixed top-4 right-4 z-50 text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-zinc-600 transition-colors cursor-pointer"
        >
          View High Scores
        </button>
      )}
      <div className="flex flex-col gap-8">
        <h1 className="fade-in text-8xl uppercase font-anton leading-none max-w-sm">
          COLOR GUESSER
        </h1>
        <p className="fade-in text-lg text-zinc-600 max-w-sm">
          How well can you remember colors? We show you one color, then you recreate it.
        </p>
        <div className="fade-in">
          <Button
            onClick={onStart}
            variant="brand"
            fullWidth
          >
            PLAY
          </Button>
        </div>
        {activePlayerName && (
          <PlayerNameField
            activePlayerName={activePlayerName}
            onChangePlayerName={onChangePlayerName}
          />
        )}
      </div>
    </>
  );
}
