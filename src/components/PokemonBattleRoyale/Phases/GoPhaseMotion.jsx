import { battlePhases } from "../../../constants/battleConstants";
import ReadyGoPhaseMotion from "./ReadyGoPhaseMotion";

export default function GoPhaseMotion() {
  return (
    <ReadyGoPhaseMotion phase={battlePhases.GO} textColor={"text-green-500"} />
  );
}
