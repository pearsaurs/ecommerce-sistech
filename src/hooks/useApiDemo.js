"use client";

import { useState, useCallback } from "react";


export function useApiDemo(fetchFn) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasRun, setHasRun] = useState(false);

  const run = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      setHasRun(true);

      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setData(null);
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setIsLoading(false);
    }
  }, [fetchFn]);

  return { data, isLoading, error, hasRun, run };
}
