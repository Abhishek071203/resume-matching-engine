import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="mx-auto max-w-6xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold leading-tight md:text-7xl"
        >
          AI Resume Matching
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}
            Engine
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-8 max-w-3xl text-lg text-slate-300"
        >
          TF-IDF + Cosine Similarity powered recruiter intelligence platform for AI candidate ranking and smart hiring analytics.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 font-semibold shadow-2xl shadow-cyan-500/30"
        >
          Explore Dashboard
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;