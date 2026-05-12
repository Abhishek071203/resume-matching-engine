const AnalyticsPanel = () => {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-cyan-400">
            Matching Accuracy
          </h3>

          <p className="mt-4 text-4xl font-bold">
            96%
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-purple-400">
            AI Confidence
          </h3>

          <p className="mt-4 text-4xl font-bold">
            High
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-cyan-400">
            Ranking Engine
          </h3>

          <p className="mt-4 text-4xl font-bold">
            Live
          </p>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsPanel;