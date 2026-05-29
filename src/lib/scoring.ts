import type { GameRound } from "@/types";

export function calculateAverageScore(rounds: GameRound[]): number {
  if (rounds.length === 0) return 0;
  return rounds.reduce((sum, round) => sum + (round.score ?? 0), 0) / rounds.length;
}

export function extractRoundScores(rounds: GameRound[]): number[] {
  return rounds.map((round) => round.score ?? 0);
}
