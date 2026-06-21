"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardHeader } from "@/components/ui/Card";
import { ChartContainer } from "@/components/ui/ChartContainer";
import type { ProfitByProduct } from "@/lib/types";
import { formatCurrency, truncateText } from "@/lib/utils";

interface ProfitByProductChartProps {
  data: ProfitByProduct[];
}

export function ProfitByProductChart({ data }: ProfitByProductChartProps) {
  const chartData = data.slice(0, 8);

  return (
    <Card className="h-full">
      <CardHeader
        title="Profit by Product"
        description="Top products by total profit"
      />
      <ChartContainer>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="productName"
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => truncateText(value, 12)}
              className="fill-muted-foreground"
            />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              className="fill-muted-foreground"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value) => [formatCurrency(Number(value)), "Profit"]}
              labelFormatter={(label) => String(label)}
            />
            <Bar
              dataKey="profit"
              fill="hsl(217 91% 60%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
