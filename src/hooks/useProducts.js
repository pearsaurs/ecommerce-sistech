"use client";

import { useState, useEffect, useCallback } from "react";
import { getProducts } from "@/lib/api";


export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const nextProducts = await getProducts();
      setProducts(nextProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return { products, isLoading, error, retry: loadProducts };
}
