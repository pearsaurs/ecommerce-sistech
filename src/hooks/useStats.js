"use client";

import { useState, useEffect, useCallback } from "react";
import { getStats } from "@/lib/api";

export function useStats() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const result = await getStats();
      setStats(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load stats.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return { stats, isLoading, error, retry: loadStats };
}
