import { calculateAverageScore, extractRoundScores } from "@/lib/scoring";

describe("scoring", () => {
  describe("calculateAverageScore", () => {
    it("returns 0 for empty rounds", () => {
      expect(calculateAverageScore([])).toBe(0);
    });

    it("averages round scores", () => {
      const rounds = [
        { targetColor: "#000", score: 80 },
        { targetColor: "#111", score: 90 },
      ];
      expect(calculateAverageScore(rounds)).toBe(85);
    });

    it("handles undefined scores as 0", () => {
      const rounds = [
        { targetColor: "#000", score: 80 },
        { targetColor: "#111" },
      ];
      expect(calculateAverageScore(rounds)).toBe(40);
    });
  });

  describe("extractRoundScores", () => {
    it("extracts scores from rounds", () => {
      const rounds = [
        { targetColor: "#000", score: 80 },
        { targetColor: "#111", score: 90 },
      ];
      expect(extractRoundScores(rounds)).toEqual([80, 90]);
    });

    it("handles undefined scores as 0", () => {
      const rounds = [
        { targetColor: "#000", score: 80 },
        { targetColor: "#111" },
      ];
      expect(extractRoundScores(rounds)).toEqual([80, 0]);
    });
  });
});
