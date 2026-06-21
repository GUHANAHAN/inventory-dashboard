"use client";

import { useCallback, useMemo, useState } from "react";
import {
  calculateStats,
  getLowStockProducts,
  getMonthlySalesTrend,
  getProfitByProduct,
  getStockDistribution,
  getTopSellingProducts,
} from "@/lib/analytics";
import { parseInventoryFile } from "@/lib/parse-file";
import { sampleInventoryData } from "@/lib/sample-data";
import type { InventoryItem } from "@/lib/types";

export function useInventoryData() {
  const [items, setItems] = useState<InventoryItem[]>(sampleInventoryData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isSampleData, setIsSampleData] = useState(true);

  const uploadFile = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await parseInventoryFile(file);

      if (result.error) {
        setError(result.error);
        return false;
      }

      setItems(result.data);
      setFileName(file.name);
      setIsSampleData(false);
      return true;
    } catch {
      setError("An unexpected error occurred while processing the file.");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetToSample = useCallback(() => {
    setItems(sampleInventoryData);
    setFileName(null);
    setIsSampleData(true);
    setError(null);
  }, []);

  const stats = useMemo(() => calculateStats(items), [items]);
  const profitByProduct = useMemo(() => getProfitByProduct(items), [items]);
  const stockDistribution = useMemo(
    () => getStockDistribution(items),
    [items],
  );
  const monthlySales = useMemo(() => getMonthlySalesTrend(items), [items]);
  const topSelling = useMemo(() => getTopSellingProducts(items), [items]);
  const lowStock = useMemo(() => getLowStockProducts(items), [items]);

  return {
    items,
    stats,
    profitByProduct,
    stockDistribution,
    monthlySales,
    topSelling,
    lowStock,
    isLoading,
    error,
    fileName,
    isSampleData,
    uploadFile,
    resetToSample,
    setError,
  };
}
