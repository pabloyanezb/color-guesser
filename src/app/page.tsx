"use client";

import { useCallback } from "react";
import { useGame } from "@/hooks/useGame";
import { StartPhase } from "@/components/phases/StartPhase";
import { MemorizePhase } from "@/components/phases/MemorizePhase";
import { GuessPhase } from "@/components/phases/GuessPhase";
import { ResultsPhase } from "@/components/phases/ResultsPhase";
import { FinalResultsPhase } from "@/components/phases/FinalResultsPhase";
import { HighScoresPhase } from "@/components/phases/HighScoresPhase";
import { useHighScoresStore } from "@/store/highscoresStore";

export default function Home() {
  const game = useGame();
  const { handleViewTopScores } = game;
  const activePlayerName = useHighScoresStore((state) => state.activePlayerName);
  const setActivePlayerName = useHighScoresStore((state) => state.setActivePlayerName);
  const addHighScore = useHighScoresStore((state) => state.addHighScore);

  const handleSaveScore = useCallback((
    playerTag: string,
    finalScore: number,
    roundScores: number[],
  ) => {
    addHighScore({
      playerName: playerTag,
      finalScore,
      roundScores,
    });
    handleViewTopScores("final");
  }, [addHighScore, handleViewTopScores]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 px-4">
      <div
        className="w-full max-w-2xl"
        key={game.animKey}
      >
        {game.phase === "start" && (
          <StartPhase
            onStart={game.startGame}
            onViewHighScores={() => game.handleViewTopScores("start")}
            activePlayerName={activePlayerName}
            onChangePlayerName={setActivePlayerName}
          />
        )}
        {game.phase === "memorize" && game.currentRoundData && (
          <MemorizePhase
            targetColor={game.currentRoundData.targetColor}
            onComplete={game.goToGuess}
          />
        )}
        {game.phase === "guess" && (
          <GuessPhase
            hsl={game.guess}
            colorIndex={game.currentRound}
            onChange={game.setGuess}
            onSubmit={game.handleSubmit}
          />
        )}
        {game.phase === "results" && game.currentRoundData && (
          <ResultsPhase
            round={game.currentRoundData}
            onContinue={game.handleContinue}
          />
        )}
        {game.phase === "final" && (
          <FinalResultsPhase
            rounds={game.rounds}
            onPlayAgain={game.handlePlayAgain}
            onSaveScore={handleSaveScore}
            initialPlayerTag={activePlayerName}
          />
        )}
        {game.phase === "highscores" && (
          <HighScoresPhase
            buttonLabel={game.highscoresOrigin === "start" ? "Return" : "Play Again"}
            onButtonClick={game.handlePlayAgain}
          />
        )}
      </div>
    </main>
  );
}
