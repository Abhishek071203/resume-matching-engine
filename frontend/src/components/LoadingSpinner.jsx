const LoadingSpinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
    </div>
  );
};

export default LoadingSpinner;