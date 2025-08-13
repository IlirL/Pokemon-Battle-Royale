import { motion } from "framer-motion";
import { battlePhases } from "../../../constants/battleConstants";
export default function IntroPhaseMotion() {
  return (
    <motion.div
      key={battlePhases.INTRO}
      className="fixed inset-0 z-[9999] flex items-center justify-center h-screen w-screen bg-gradient-radial from-[#87ceeb] via-[#4169e1] to-[#191970]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.img
        src="/pokeball.png"
        alt="Loading"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
        className="w-32 h-32"
      />
    </motion.div>
  );
}
