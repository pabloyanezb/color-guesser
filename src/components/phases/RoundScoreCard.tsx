"use client";

import type { GameRound } from "@/types";
import { ColorSwatch } from "@/components/ui/ColorSwatch";

interface RoundScoreCardProps {
  round: GameRound;
  index: number;
}

export function RoundScoreCard({ round, index }: RoundScoreCardProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-lg font-bold">
        {index + 1}/3 - {round.score?.toFixed(1) ?? "0.0"}
      </span>
      <ColorSwatch
        color={round.targetColor}
        size="md"
        bordered
        splitColor={round.guessColor}
      />
    </div>
  );
}
