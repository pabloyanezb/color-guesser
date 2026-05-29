"use client";

import { useEffect, useState } from "react";
import { ROLLING_DURATION, SCORE_CHANGE_DELAY } from "@/lib/constants";

export function useDelayedVisibility(): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const visibilityTimer = setTimeout(() => {
      setVisible(true);
    }, ROLLING_DURATION + SCORE_CHANGE_DELAY);
    return () => clearTimeout(visibilityTimer);
  }, []);

  return visible;
}
