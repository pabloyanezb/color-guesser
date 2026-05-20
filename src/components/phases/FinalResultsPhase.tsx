"use client";

import { useEffect, useState } from "react";
import type { GameRound, PlayerTag } from "@/types";
import { Button } from "@/components/ui/Button";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { ScoreSaver } from "@/components/phases/ScoreSaver";
import { RoundScoreCard } from "@/components/phases/RoundScoreCard";
import { PLAYER_TAG_REGEX } from "@/lib/validation";
import { ROLLING_DURATION, SCORE_CHANGE_DELAY } from "@/lib/constants";
import { calculateAverageScore, extractRoundScores } from "@/lib/game";

interface FinalResultsPhaseProps {
  rounds: GameRound[];
  onPlayAgain: () => void;
  onSaveScore?: (playerTag: PlayerTag, finalScore: number, roundScores: number[]) => void;
  initialPlayerTag?: string;
}

export function FinalResultsPhase({
  rounds,
  onPlayAgain,
  onSaveScore,
  initialPlayerTag = "",
}: FinalResultsPhaseProps) {
  const averageScore = calculateAverageScore(rounds);
  const roundScores = extractRoundScores(rounds);
  const [scoreStr, setScoreStr] = useState("00.0");
  const [buttonVisible, setButtonVisible] = useState(false);
  const [playerTag, setPlayerTag] = useState(initialPlayerTag);
  const [hasDecidedSave, setHasDecidedSave] = useState(false);
  const [savedScore, setSavedScore] = useState(false);
  const [showTagError, setShowTagError] = useState(false);

  const handleSave = () => {
    const isTagValid = PLAYER_TAG_REGEX.test(playerTag);
    if (!isTagValid) {
      setShowTagError(true);
      return;
    }
    onSaveScore?.(playerTag, averageScore, roundScores);
    setShowTagError(false);
    setSavedScore(true);
    setHasDecidedSave(true);
  };

  const handleSkip = () => {
    setShowTagError(false);
    setSavedScore(false);
    setHasDecidedSave(true);
  };

  useEffect(() => {
    const scoreTimer = setTimeout(() => {
      setScoreStr(averageScore.toFixed(1));
    }, SCORE_CHANGE_DELAY);
    return () => clearTimeout(scoreTimer);
  }, [averageScore]);

  useEffect(() => {
    const buttonTimer = setTimeout(() => {
      setButtonVisible(true);
    }, ROLLING_DURATION + SCORE_CHANGE_DELAY);
    return () => clearTimeout(buttonTimer);
  }, []);

  return (
    <div className="flex flex-col gap-8 w-full">
      <p className="fade-in text-xl uppercase font-bold tracking-widest">
        Final Results
      </p>

      <div className="text-7xl font-bold font-mono text-center flex justify-center">
        <RollingNumber
          value={scoreStr}
          duration={ROLLING_DURATION}
        />
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-6">
        {rounds.map((round, index) => (
          <RoundScoreCard
            key={index}
            round={round}
            index={index}
          />
        ))}
      </div>

      <div className="h-11">
        {buttonVisible && !hasDecidedSave && (
          <ScoreSaver
            playerTag={playerTag}
            onPlayerTagChange={(normalized) => {
              setPlayerTag(normalized);
              if (normalized.length >= 3) {
                setShowTagError(false);
              }
            }}
            onSave={handleSave}
            onSkip={handleSkip}
            showError={showTagError}
            disabled={hasDecidedSave}
          />
        )}
        {buttonVisible && hasDecidedSave && !savedScore && (
          <div className="flex gap-2">
            <Button
              onClick={onPlayAgain}
              variant="brand"
              fullWidth
            >
              <span className="fade-in-delay">Play Again</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
