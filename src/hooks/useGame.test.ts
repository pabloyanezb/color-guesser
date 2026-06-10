import { renderHook, act } from "@testing-library/react";
import { useGame } from "@/hooks/useGame";

describe("useGame", () => {
  it("starts in start phase", () => {
    const { result } = renderHook(() => useGame());
    expect(result.current.phase).toBe("start");
  });

  it("startGame transitions to memorize phase", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.startGame();
    });

    expect(result.current.phase).toBe("memorize");
    expect(result.current.rounds).toHaveLength(3);
    expect(result.current.currentRound).toBe(0);
  });

  it("goToGuess transitions to guess phase", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.startGame();
    });

    act(() => {
      result.current.goToGuess();
    });

    expect(result.current.phase).toBe("guess");
  });

  it("handleSubmit transitions to results phase", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.startGame();
    });

    act(() => {
      result.current.goToGuess();
    });

    act(() => {
      result.current.handleSubmit();
    });

    expect(result.current.phase).toBe("results");
    expect(result.current.rounds[0].guessColor).toBeDefined();
    expect(result.current.rounds[0].score).toBeDefined();
  });

  it("handleContinue advances to next round", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.startGame();
    });

    act(() => {
      result.current.goToGuess();
    });

    act(() => {
      result.current.handleSubmit();
    });

    act(() => {
      result.current.handleContinue();
    });

    expect(result.current.phase).toBe("memorize");
    expect(result.current.currentRound).toBe(1);
  });

  it("handleContinue after last round goes to final", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.startGame();
    });

    for (let i = 0; i < 3; i++) {
      act(() => {
        result.current.goToGuess();
      });

      act(() => {
        result.current.handleSubmit();
      });

      act(() => {
        result.current.handleContinue();
      });
    }

    expect(result.current.phase).toBe("final");
  });

  it("handlePlayAgain returns to start", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.startGame();
    });

    act(() => {
      result.current.handlePlayAgain();
    });

    expect(result.current.phase).toBe("start");
  });

  it("handleViewTopScores transitions to highscores", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.handleViewTopScores("start");
    });

    expect(result.current.phase).toBe("highscores");
    expect(result.current.highscoresOrigin).toBe("start");
  });

  it("handleViewTopScores defaults to final", () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.handleViewTopScores();
    });

    expect(result.current.highscoresOrigin).toBe("final");
  });
});
