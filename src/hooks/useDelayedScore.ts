"use client";

import { useEffect, useState } from "react";
import { SCORE_CHANGE_DELAY } from "@/lib/constants";

export function useDelayedScore(score: number): string {
  const [scoreStr, setScoreStr] = useState("00.0");

  useEffect(() => {
    const scoreTimer = setTimeout(() => {
      setScoreStr(score.toFixed(1));
    }, SCORE_CHANGE_DELAY);
    return () => clearTimeout(scoreTimer);
  }, [score]);

  return scoreStr;
}
