import { useEffect, useRef, useState } from "react";

export const useBattleAnimations = (shouldAnimate = true) => {
  const [isClashing, setIsClashing] = useState(false);
  const [clashEffect, setClashEffect] = useState(false);
  const clashIntervalRef = useRef(null);

  const [showWinnerAnimation, setShowWinnerAnimation] = useState(false);
  const [celebrationEffect, setCelebrationEffect] = useState(false);

  const startClashCycle = () => {
    setIsClashing(true);
    setClashEffect(true);

    setTimeout(() => {
      setIsClashing(false);
      setTimeout(() => setClashEffect(false), 100);
    }, 600);
  };

  useEffect(() => {
    if (shouldAnimate) {
      const initialTimeout = setTimeout(startClashCycle, 1000);

      clashIntervalRef.current = setInterval(startClashCycle, 2000);

      return () => {
        clearTimeout(initialTimeout);
        if (clashIntervalRef.current) {
          clearInterval(clashIntervalRef.current);
        }
      };
    }
  }, [shouldAnimate]);

  const stopClashAnimations = () => {
    if (clashIntervalRef.current) {
      clearInterval(clashIntervalRef.current);
      clashIntervalRef.current = null;
    }
    setIsClashing(false);
    setClashEffect(false);
  };

  const startWinnerCelebration = (delay = 500, duration = 2000) => {
    setTimeout(() => {
      setShowWinnerAnimation(true);
      setCelebrationEffect(true);

      setTimeout(() => {
        setShowWinnerAnimation(false);
        setTimeout(() => setCelebrationEffect(false), 200);
      }, duration);
    }, delay);
  };

  const resetAnimations = () => {
    stopClashAnimations();
    setShowWinnerAnimation(false);
    setCelebrationEffect(false);
  };

  return {
    isClashing,
    clashEffect,
    stopClashAnimations,
    showWinnerAnimation,
    celebrationEffect,
    startWinnerCelebration,
    resetAnimations,
  };
};
