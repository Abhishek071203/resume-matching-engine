import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-cyan-400">
          AI Recruiter
        </h1>

        <div className="hidden gap-6 md:flex">
          <button className="text-slate-300 hover:text-cyan-400 transition">
            Dashboard
          </button>

          <button className="text-slate-300 hover:text-cyan-400 transition">
            Analytics
          </button>

          <button className="text-slate-300 hover:text-cyan-400 transition">
            Rankings
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;