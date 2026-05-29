"use client";

import type { ResultsPhaseProps } from "@/types";
import { Button } from "@/components/ui/Button";
import { ColorSwatch } from "@/components/ui/ColorSwatch";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { ROLLING_DURATION } from "@/lib/constants";
import { useDelayedScore } from "@/hooks/useDelayedScore";
import { useDelayedVisibility } from "@/hooks/useDelayedVisibility";

export function ResultsPhase({ round, onContinue }: ResultsPhaseProps) {
  const score = round.score ?? 0;
  const scoreStr = useDelayedScore(score);
  const buttonVisible = useDelayedVisibility();

  return (
    <div className="flex flex-col gap-8 w-full">
      <p className="fade-in text-xl uppercase font-bold tracking-widest">
        Result
      </p>

      <div className="text-7xl font-bold font-mono text-center flex justify-center">
        <RollingNumber
          value={scoreStr}
          duration={ROLLING_DURATION}
        />
      </div>

      <div className="flex justify-center">
        <ColorSwatch
          color={round.targetColor}
          size="lg"
          bordered
          splitColor={round.guessColor}
        />
      </div>

      <div className="h-11">
        {buttonVisible && (
          <Button
            onClick={onContinue}
            variant="brand"
            fullWidth
          >
            <span className="fade-in-delay">Continue</span>
          </Button>
        )}
      </div>
    </div>
  );
}
