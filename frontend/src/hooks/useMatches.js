import { useEffect, useState } from "react";
import api from "../services/api";

const useMatches = () => {
  const [matches, setMatches] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMatches = async () => {
    try {
      setLoading(true);

      const response = await api.get("/matches");

      setMatches(response.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch match results");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return {
    matches,
    loading,
    error,
    retry: fetchMatches
  };
};

export default useMatches;