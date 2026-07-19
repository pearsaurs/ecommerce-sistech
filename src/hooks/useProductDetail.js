"use client";

import { useState, useEffect, useCallback } from "react";
import { getProductById } from "@/lib/api";


export function useProductDetail(id) {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProduct = useCallback(async () => {
    if (!id) return;

    try {
      setIsLoading(true);
      setError("");

      const result = await getProductById(id);
      setProduct(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load product.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  return { product, isLoading, error, retry: loadProduct };
}
