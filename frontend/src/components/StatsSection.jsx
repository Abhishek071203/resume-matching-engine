const stats = [
  {
    label: "Resumes",
    value: "10+"
  },
  {
    label: "Korean Companies",
    value: "3"
  },
  {
    label: "AI Ranking",
    value: "TF-IDF"
  },
  {
    label: "Similarity",
    value: "Cosine"
  }
];

const StatsSection = () => {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <h2 className="text-3xl font-bold text-cyan-400">
              {item.value}
            </h2>

            <p className="mt-2 text-slate-400">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;