import { motion } from "framer-motion";

export default function ReadyGoPhaseMotion({ phase, textColor }) {
  return (
    <motion.div
      key={`div${phase}`}
      className="fixed inset-0 z-[9999] flex items-center justify-center h-screen w-screen  bg-gradient-radial from-[#87ceeb] via-[#4169e1] to-[#191970]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        key={`div${phase}`}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className={`text-white font-bold text-7xl drop-shadow-lg text-yellow-500 ${textColor}`}
      >
        {phase}
      </motion.span>
    </motion.div>
  );
}
