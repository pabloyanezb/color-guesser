import { renderHook, act } from "@testing-library/react";
import { useDelayedScore } from "@/hooks/useDelayedScore";
import { SCORE_CHANGE_DELAY } from "@/lib/constants";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("useDelayedScore", () => {
  it("returns 00.0 initially", () => {
    const { result } = renderHook(() => useDelayedScore(85.5));
    expect(result.current).toBe("00.0");
  });

  it("updates to score after SCORE_CHANGE_DELAY", () => {
    const { result } = renderHook(() => useDelayedScore(85.5));

    act(() => {
      jest.advanceTimersByTime(SCORE_CHANGE_DELAY);
    });

    expect(result.current).toBe("85.5");
  });

  it("re-triggers when score changes", () => {
    const { result, rerender } = renderHook(
      ({ score }) => useDelayedScore(score),
      { initialProps: { score: 80 } },
    );

    act(() => {
      jest.advanceTimersByTime(SCORE_CHANGE_DELAY);
    });
    expect(result.current).toBe("80.0");

    rerender({ score: 95 });

    act(() => {
      jest.advanceTimersByTime(SCORE_CHANGE_DELAY);
    });
    expect(result.current).toBe("95.0");
  });
});
