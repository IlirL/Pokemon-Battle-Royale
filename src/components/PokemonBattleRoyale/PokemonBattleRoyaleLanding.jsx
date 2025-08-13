import React, { useState, useEffect } from "react";
import GamePhaseMotion from "./Phases/GamePhaseMotion";
import { battlePhases } from "../../constants/battleConstants";
import AnimatePhaseChanges from "./Animations/AnimatePhaseChanges";

export default function PokemonBattleRoyaleLanding() {
  const [phase, setPhase] = useState(battlePhases.INTRO);
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(battlePhases.READY), 2000),
      setTimeout(() => setPhase(battlePhases.GO), 3000),
      setTimeout(() => setPhase(battlePhases.GAME), 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      {phase === battlePhases.GAME ? (
        <GamePhaseMotion />
      ) : (
        <AnimatePhaseChanges phase={phase} />
      )}
    </>
  );
}
