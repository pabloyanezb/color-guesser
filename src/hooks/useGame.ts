"use client";

import { useState, useCallback } from "react";
import type { Phase, HSL, GameRound } from "@/types";
import { createGameRounds, generateRandomGuess } from "@/lib/game";
import { hslToHex, calculateScore } from "@/lib/color";

export function useGame() {
  const [phase, setPhase] = useState<Phase>("start");
  const [highscoresOrigin, setHighscoresOrigin] = useState<"start" | "final">("start");
  const [rounds, setRounds] = useState<GameRound[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [guess, setGuess] = useState<HSL>({ h: 180, s: 50, l: 50 });
  const [animKey, setAnimKey] = useState(0);

  const startGame = useCallback(() => {
    const newRounds = createGameRounds(3);
    setRounds(newRounds);
    setCurrentRound(0);
    setAnimKey((k) => k + 1);
    setPhase("memorize");
  }, []);

  const goToGuess = useCallback(() => {
    setGuess(generateRandomGuess());
    setAnimKey((k) => k + 1);
    setPhase("guess");
  }, []);

  const handleSubmit = useCallback(() => {
    const guessColor = hslToHex(guess);
    const score = calculateScore(rounds[currentRound].targetColor, guessColor);

    const updatedRounds = [...rounds];
    updatedRounds[currentRound] = {
      ...updatedRounds[currentRound],
      guessColor,
      score,
    };
    setRounds(updatedRounds);

    setAnimKey((k) => k + 1);
    setPhase("results");
  }, [guess, rounds, currentRound]);

  const handleContinue = useCallback(() => {
    if (currentRound < rounds.length - 1) {
      setCurrentRound((r) => r + 1);
      setAnimKey((k) => k + 1);
      setPhase("memorize");
    } else {
      setAnimKey((k) => k + 1);
      setPhase("final");
    }
  }, [currentRound, rounds]);

  const handlePlayAgain = useCallback(() => {
    setPhase("start");
  }, []);

  const handleViewTopScores = useCallback((from: "start" | "final" = "final") => {
    setHighscoresOrigin(from);
    setAnimKey((k) => k + 1);
    setPhase("highscores");
  }, []);

  const currentRoundData = rounds[currentRound];

  return {
    phase,
    highscoresOrigin,
    rounds,
    currentRound,
    guess,
    animKey,
    currentRoundData,
    startGame,
    goToGuess,
    handleSubmit,
    handleContinue,
    handlePlayAgain,
    handleViewTopScores,
    setGuess,
  };
}
