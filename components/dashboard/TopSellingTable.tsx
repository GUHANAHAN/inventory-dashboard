import { Card, CardHeader } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import type { InventoryItem } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface TopSellingTableProps {
  data: InventoryItem[];
}

export function TopSellingTable({ data }: TopSellingTableProps) {
  return (
    <Card>
      <CardHeader
        title="Top Selling Products"
        description="Best performers by units sold"
      />
      <DataTable
        data={data}
        emptyMessage="No sales data available"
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
            key: "sold",
            header: "Units Sold",
            render: (item) => formatNumber(item.unitsSold),
            className: "text-right",
          },
          {
            key: "revenue",
            header: "Revenue",
            render: (item) =>
              formatCurrency(item.price * item.unitsSold),
            className: "text-right",
          },
        ]}
      />
    </Card>
  );
}
