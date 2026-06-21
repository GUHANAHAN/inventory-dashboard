import type {
  DashboardStats,
  InventoryItem,
  MonthlySales,
  ProfitByProduct,
  StockDistribution,
} from "./types";
import { LOW_STOCK_THRESHOLD } from "./types";

function getUniqueProducts(items: InventoryItem[]): InventoryItem[] {
  const productMap = new Map<string, InventoryItem>();

  for (const item of items) {
    const existing = productMap.get(item.productName);
    if (!existing || item.stock < existing.stock) {
      productMap.set(item.productName, item);
    }
  }

  return Array.from(productMap.values());
}

export function calculateStats(items: InventoryItem[]): DashboardStats {
  const totalRevenue = items.reduce(
    (sum, item) => sum + item.price * item.unitsSold,
    0,
  );
  const totalProfit = items.reduce(
    (sum, item) => sum + (item.price - item.cost) * item.unitsSold,
    0,
  );
  const uniqueProducts = getUniqueProducts(items);

  return {
    totalRevenue,
    totalProfit,
    totalProducts: uniqueProducts.length,
    lowStockCount: uniqueProducts.filter(
      (item) => item.stock < LOW_STOCK_THRESHOLD,
    ).length,
  };
}

export function getProfitByProduct(items: InventoryItem[]): ProfitByProduct[] {
  const profitMap = new Map<string, number>();

  for (const item of items) {
    const profit = (item.price - item.cost) * item.unitsSold;
    profitMap.set(
      item.productName,
      (profitMap.get(item.productName) ?? 0) + profit,
    );
  }

  return Array.from(profitMap.entries())
    .map(([productName, profit]) => ({ productName, profit }))
    .sort((a, b) => b.profit - a.profit);
}

export function getStockDistribution(items: InventoryItem[]): StockDistribution[] {
  const uniqueProducts = getUniqueProducts(items);
  const categoryMap = new Map<string, number>();

  for (const item of uniqueProducts) {
    categoryMap.set(
      item.category,
      (categoryMap.get(item.category) ?? 0) + item.stock,
    );
  }

  return Array.from(categoryMap.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthlySalesTrend(items: InventoryItem[]): MonthlySales[] {
  const monthMap = new Map<string, { sales: number; revenue: number }>();

  for (const item of items) {
    const month = item.month ?? "Unknown";
    const existing = monthMap.get(month) ?? { sales: 0, revenue: 0 };
    monthMap.set(month, {
      sales: existing.sales + item.unitsSold,
      revenue: existing.revenue + item.price * item.unitsSold,
    });
  }

  return Array.from(monthMap.entries())
    .map(([month, data]) => ({ month, ...data }))
    .filter((entry) => entry.month !== "Unknown")
    .sort((a, b) => a.month.localeCompare(b.month));
}

export function getTopSellingProducts(
  items: InventoryItem[],
  limit = 5,
): InventoryItem[] {
  const salesMap = new Map<string, InventoryItem & { totalSold: number }>();

  for (const item of items) {
    const existing = salesMap.get(item.productName);
    if (existing) {
      existing.totalSold += item.unitsSold;
    } else {
      salesMap.set(item.productName, { ...item, totalSold: item.unitsSold });
    }
  }

  return Array.from(salesMap.values())
    .sort((a, b) => b.totalSold - a.totalSold)
    .slice(0, limit)
    .map(({ totalSold, ...item }) => ({
      ...item,
      unitsSold: totalSold,
    }));
}

export function getLowStockProducts(items: InventoryItem[]): InventoryItem[] {
  return getUniqueProducts(items)
    .filter((item) => item.stock < LOW_STOCK_THRESHOLD)
    .sort((a, b) => a.stock - b.stock);
}
