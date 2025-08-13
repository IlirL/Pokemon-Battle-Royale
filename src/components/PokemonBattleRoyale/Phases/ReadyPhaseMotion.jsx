import { motion } from "framer-motion";
import { battlePhases } from "../../../constants/battleConstants";
import ReadyGoPhaseMotion from "./ReadyGoPhaseMotion";

export default function ReadyPhaseMotion() {
  return (
    <ReadyGoPhaseMotion
      phase={battlePhases.READY}
      textColor={"text-yellow-500"}
    />
  );
}
