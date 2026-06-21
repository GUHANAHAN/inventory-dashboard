export interface InventoryItem {
  id: string;
  productName: string;
  category: string;
  stock: number;
  price: number;
  cost: number;
  unitsSold: number;
  month?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalProfit: number;
  totalProducts: number;
  lowStockCount: number;
}

export interface ProfitByProduct {
  productName: string;
  profit: number;
}

export interface StockDistribution {
  name: string;
  value: number;
}

export interface MonthlySales {
  month: string;
  sales: number;
  revenue: number;
}

export interface ParseResult {
  data: InventoryItem[];
  error?: string;
}

export const LOW_STOCK_THRESHOLD = 10;

export const EXPECTED_COLUMNS = [
  "Product Name",
  "Category",
  "Stock",
  "Price",
  "Cost",
  "Units Sold",
  "Month",
] as const;
