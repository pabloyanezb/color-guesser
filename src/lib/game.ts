import chroma from "chroma-js";
import type { HSL, GameRound } from "@/types";

export function hslToHex(hsl: HSL): string {
  return chroma.hsl(hsl.h, hsl.s / 100, hsl.l / 100).hex();
}

export function generateRandomHSL(): HSL {
  return {
    h: Math.floor(Math.random() * 360),
    s: 50 + Math.floor(Math.random() * 40),
    l: 40 + Math.floor(Math.random() * 30),
  };
}

export function calculateScore(original: string, guess: string): number {
  const delta = chroma.deltaE(original, guess);
  return Math.max(0, Number((100 - delta).toFixed(1)));
}

export function generateRandomColor(): string {
  const hsl = generateRandomHSL();
  return hslToHex(hsl);
}

export function generateColorSequence(count: number, targetColor: string): string[] {
  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    colors.push(generateRandomColor());
  }
  colors.push(targetColor);
  return colors;
}

export function getRotationDelay(
  index: number,
  baseDelay = 30,
  increment = 60,
): number {
  return baseDelay + index * increment;
}

export function createGameRounds(count: number): GameRound[] {
  return Array.from({ length: count }, () => ({
    targetColor: generateRandomColor(),
  }));
}

export function generateRandomGuess(): HSL {
  return { h: Math.floor(Math.random() * 361), s: 50, l: 50 };
}

export function calculateAverageScore(rounds: GameRound[]): number {
  if (rounds.length === 0) return 0;
  return rounds.reduce((sum, round) => sum + (round.score ?? 0), 0) / rounds.length;
}

export function extractRoundScores(rounds: GameRound[]): number[] {
  return rounds.map((round) => round.score ?? 0);
}
