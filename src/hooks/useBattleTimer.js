import { useState, useEffect, useRef } from "react";

export const useBattleTimer = (duration, onEnd, shouldStart = true) => {
  const [battleEnded, setBattleEnded] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);
  const timerRef = useRef(null);
  const timeLeftRef = useRef(duration);

  const resetTimer = () => {
    timeLeftRef.current = duration;
    setTimeLeft(duration);
    setBattleEnded(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      timeLeftRef.current -= 1;
      setTimeLeft(timeLeftRef.current);

      if (timeLeftRef.current === 0) {
        setBattleEnded(true);
        if (onEnd) {
          onEnd();
        }
      }
    }, 1000);
  };

  useEffect(() => {
    if (shouldStart && !battleEnded) {
      startTimer();
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [shouldStart, battleEnded]);

  useEffect(() => {
    if (battleEnded && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [battleEnded]);

  return {
    timeLeft,
    battleEnded,
    resetTimer,
    setBattleEnded,
  };
};
