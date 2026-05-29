import { renderHook, act } from "@testing-library/react";
import { useDelayedVisibility } from "@/hooks/useDelayedVisibility";
import { ROLLING_DURATION, SCORE_CHANGE_DELAY } from "@/lib/constants";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("useDelayedVisibility", () => {
  it("returns false initially", () => {
    const { result } = renderHook(() => useDelayedVisibility());
    expect(result.current).toBe(false);
  });

  it("returns true after ROLLING_DURATION + SCORE_CHANGE_DELAY", () => {
    const { result } = renderHook(() => useDelayedVisibility());

    act(() => {
      jest.advanceTimersByTime(ROLLING_DURATION + SCORE_CHANGE_DELAY);
    });

    expect(result.current).toBe(true);
  });
});
