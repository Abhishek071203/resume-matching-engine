import { motion } from "framer-motion";

const ScoreBar = ({ score }) => {
  return (
    <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-700">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score * 100}%` }}
        transition={{ duration: 1 }}
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
      />
    </div>
  );
};

export default ScoreBar;