import { render, screen } from "@testing-library/react";
import { RoundScoreCard } from "@/components/phases/shared/RoundScoreCard";

describe("RoundScoreCard", () => {
  it("renders index label and score", () => {
    const round = { targetColor: "#ff0000", guessColor: "#ff0001", score: 85.5 };
    render(<RoundScoreCard round={round} index={0} />);

    expect(screen.getByText("1/3 - 85.5")).toBeInTheDocument();
  });

  it("renders ColorSwatch with target and split colors", () => {
    const round = { targetColor: "#ff0000", guessColor: "#00ff00", score: 50 };
    render(<RoundScoreCard round={round} index={1} />);

    expect(screen.getByText("2/3 - 50.0")).toBeInTheDocument();
  });

  it("falls back to 0.0 when score is undefined", () => {
    const round = { targetColor: "#ff0000" };
    render(<RoundScoreCard round={round} index={2} />);

    expect(screen.getByText("3/3 - 0.0")).toBeInTheDocument();
  });
});
