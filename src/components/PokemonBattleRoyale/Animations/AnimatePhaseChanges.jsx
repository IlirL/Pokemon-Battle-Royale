import { AnimatePresence } from "framer-motion";
import IntroPhaseMotion from "../Phases/IntroPhaseMotion";
import ReadyPhaseMotion from "../Phases/ReadyPhaseMotion";
import GoPhaseMotion from "../Phases/GoPhaseMotion";
import { battlePhases } from "../../../constants/battleConstants";

export default function AnimatePhaseChanges({ phase }) {
  return (
    <AnimatePresence>
      {phase === battlePhases.INTRO && <IntroPhaseMotion />}
      {phase === battlePhases.READY && <ReadyPhaseMotion />}
      {phase === battlePhases.GO && <GoPhaseMotion />}
    </AnimatePresence>
  );
}
