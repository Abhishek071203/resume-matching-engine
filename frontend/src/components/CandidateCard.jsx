import { motion } from "framer-motion";
import ScoreBar from "./ScoreBar";

const CandidateCard = ({ candidate, index }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`rounded-2xl border p-5 backdrop-blur-xl transition ${
        index === 0
          ? "border-cyan-400/40 bg-cyan-500/10 shadow-lg shadow-cyan-500/20"
          : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">
          #{index + 1} {candidate.candidate}
        </h3>

        <span className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-300">
          {(candidate.score * 100).toFixed(0)}%
        </span>
      </div>

      <ScoreBar score={candidate.score} />
    </motion.div>
  );
};

export default CandidateCard;