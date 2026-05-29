import type { HSL, GameRound } from "@/types";
import { generateRandomColor } from "@/lib/color";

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
