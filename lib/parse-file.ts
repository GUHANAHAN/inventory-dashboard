import * as XLSX from "xlsx";
import type { InventoryItem, ParseResult } from "./types";

const COLUMN_ALIASES: Record<keyof Omit<InventoryItem, "id">, string[]> = {
  productName: [
    "product name",
    "product",
    "name",
    "item",
    "item name",
    "productname",
  ],
  category: ["category", "type", "group", "department"],
  stock: ["stock", "quantity", "qty", "inventory", "units in stock"],
  price: ["price", "unit price", "selling price", "sale price", "retail"],
  cost: ["cost", "unit cost", "purchase price", "wholesale"],
  unitsSold: [
    "units sold",
    "sold",
    "sales",
    "quantity sold",
    "unitssold",
    "qty sold",
  ],
  month: ["month", "sales month", "date", "period"],
};

function normalizeKey(key: string): string {
  return key.toLowerCase().trim().replace(/[_-]/g, " ");
}

function findColumnKey(
  row: Record<string, unknown>,
  aliases: string[],
): string | undefined {
  const keys = Object.keys(row);
  for (const key of keys) {
    const normalized = normalizeKey(key);
    if (aliases.some((alias) => normalized === alias || normalized.includes(alias))) {
      return key;
    }
  }
  return undefined;
}

function parseNumber(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const cleaned = value.replace(/[$,]/g, "").trim();
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

function parseMonth(value: unknown): string | undefined {
  if (!value) return undefined;

  if (typeof value === "number") {
    const date = XLSX.SSF.parse_date_code(value);
    if (date) {
      return `${date.y}-${String(date.m).padStart(2, "0")}`;
    }
  }

  if (value instanceof Date) {
    return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}`;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (/^\d{4}-\d{2}$/.test(trimmed)) return trimmed;
    const date = new Date(trimmed);
    if (!isNaN(date.getTime())) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    }
    return trimmed;
  }

  return undefined;
}

function mapRowToItem(
  row: Record<string, unknown>,
  index: number,
): InventoryItem | null {
  const productKey = findColumnKey(row, COLUMN_ALIASES.productName);
  if (!productKey) return null;

  const productName = String(row[productKey] ?? "").trim();
  if (!productName) return null;

  const categoryKey = findColumnKey(row, COLUMN_ALIASES.category);
  const stockKey = findColumnKey(row, COLUMN_ALIASES.stock);
  const priceKey = findColumnKey(row, COLUMN_ALIASES.price);
  const costKey = findColumnKey(row, COLUMN_ALIASES.cost);
  const soldKey = findColumnKey(row, COLUMN_ALIASES.unitsSold);
  const monthKey = findColumnKey(row, COLUMN_ALIASES.month);

  return {
    id: `upload-${index}`,
    productName,
    category: categoryKey ? String(row[categoryKey] ?? "Uncategorized").trim() : "Uncategorized",
    stock: stockKey ? parseNumber(row[stockKey]) : 0,
    price: priceKey ? parseNumber(row[priceKey]) : 0,
    cost: costKey ? parseNumber(row[costKey]) : 0,
    unitsSold: soldKey ? parseNumber(row[soldKey]) : 0,
    month: monthKey ? parseMonth(row[monthKey]) : undefined,
  };
}

export async function parseInventoryFile(file: File): Promise<ParseResult> {
  const validExtensions = [".xlsx", ".xls", ".csv"];
  const extension = file.name.toLowerCase().slice(file.name.lastIndexOf("."));

  if (!validExtensions.includes(extension)) {
    return {
      data: [],
      error: "Invalid file type. Please upload a .xlsx, .xls, or .csv file.",
    };
  }

  try {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array", cellDates: true });

    if (workbook.SheetNames.length === 0) {
      return { data: [], error: "The file contains no sheets." };
    }

    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
      defval: "",
    });

    if (rows.length === 0) {
      return { data: [], error: "The file contains no data rows." };
    }

    const items = rows
      .map((row, index) => mapRowToItem(row, index))
      .filter((item): item is InventoryItem => item !== null);

    if (items.length === 0) {
      return {
        data: [],
        error:
          "Could not parse any inventory rows. Ensure your file has a 'Product Name' column.",
      };
    }

    return { data: items };
  } catch {
    return {
      data: [],
      error: "Failed to parse the file. Please check the format and try again.",
    };
  }
}
