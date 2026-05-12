import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import AnalyticsPanel from "./components/AnalyticsPanel";
import Footer from "./components/Footer";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorState from "./components/ErrorState";

import Dashboard from "./pages/Dashboard";

import useMatches from "./hooks/useMatches";

const App = () => {
  const {
    matches,
    loading,
    error,
    retry
  } = useMatches();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorState retry={retry} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <Hero />

      <StatsSection />

      <AnalyticsPanel />

      <Dashboard matches={matches} />

      <Footer />
    </div>
  );
};

export default App;