import { Card, CardHeader } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import type { InventoryItem } from "@/lib/types";
import { LOW_STOCK_THRESHOLD } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface LowStockTableProps {
  data: InventoryItem[];
}

export function LowStockTable({ data }: LowStockTableProps) {
  return (
    <Card>
      <CardHeader
        title="Low Stock Products"
        description={`Items below ${LOW_STOCK_THRESHOLD} units in stock`}
      />
      <DataTable
        data={data}
        emptyMessage="All products are well stocked"
        columns={[
          {
            key: "product",
            header: "Product",
            render: (item) => (
              <span className="font-medium">{item.productName}</span>
            ),
          },
          {
            key: "category",
            header: "Category",
            render: (item) => (
              <span className="text-muted-foreground">{item.category}</span>
            ),
          },
          {
            key: "stock",
            header: "Stock",
            render: (item) => (
              <span
                className={
                  item.stock <= 5
                    ? "font-semibold text-red-500"
                    : "font-semibold text-amber-500"
                }
              >
                {formatNumber(item.stock)}
              </span>
            ),
            className: "text-right",
          },
          {
            key: "price",
            header: "Price",
            render: (item) => formatCurrency(item.price),
            className: "text-right",
          },
        ]}
      />
    </Card>
  );
}
