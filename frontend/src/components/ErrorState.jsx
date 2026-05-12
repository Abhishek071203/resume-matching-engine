const ErrorState = ({ retry }) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h2 className="text-3xl font-bold text-red-400">
        Failed to load data
      </h2>

      <button
        onClick={retry}
        className="mt-6 rounded-xl bg-red-500 px-6 py-3"
      >
        Retry
      </button>
    </div>
  );
};

export default ErrorState;