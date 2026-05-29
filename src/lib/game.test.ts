import {
  generateColorSequence,
  getRotationDelay,
  createGameRounds,
  generateRandomGuess,
} from "@/lib/game";

describe("game utils", () => {
  describe("generateColorSequence", () => {
    it("returns count + 1 colors", () => {
      const result = generateColorSequence(3, "#ff0000");
      expect(result).toHaveLength(4);
    });

    it("ends with the target color", () => {
      const result = generateColorSequence(3, "#00ff00");
      expect(result[result.length - 1]).toBe("#00ff00");
    });
  });

  describe("getRotationDelay", () => {
    it("calculates delay with defaults", () => {
      expect(getRotationDelay(0)).toBe(30);
      expect(getRotationDelay(1)).toBe(90);
      expect(getRotationDelay(2)).toBe(150);
    });

    it("accepts custom baseDelay and increment", () => {
      expect(getRotationDelay(1, 100, 50)).toBe(150);
    });
  });

  describe("createGameRounds", () => {
    it("creates the requested number of rounds", () => {
      const rounds = createGameRounds(3);
      expect(rounds).toHaveLength(3);
    });

    it("each round has a targetColor", () => {
      const rounds = createGameRounds(2);
      rounds.forEach((round) => {
        expect(round.targetColor).toMatch(/^#[0-9a-f]{6}$/);
      });
    });
  });

  describe("generateRandomGuess", () => {
    it("generates valid HSL guess values", () => {
      const result = generateRandomGuess();
      expect(result.h).toBeGreaterThanOrEqual(0);
      expect(result.h).toBeLessThanOrEqual(360);
      expect(result.s).toBe(50);
      expect(result.l).toBe(50);
    });
  });
});
