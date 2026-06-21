"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardHeader } from "@/components/ui/Card";
import { ChartContainer } from "@/components/ui/ChartContainer";
import type { MonthlySales } from "@/lib/types";
import { formatCurrency, formatMonth } from "@/lib/utils";

interface MonthlySalesChartProps {
  data: MonthlySales[];
}

export function MonthlySalesChart({ data }: MonthlySalesChartProps) {
  return (
    <Card className="h-full">
      <CardHeader
        title="Monthly Sales Trend"
        description="Units sold over time"
      />
      <ChartContainer>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11 }}
              tickFormatter={formatMonth}
              className="fill-muted-foreground"
            />
            <YAxis
              tick={{ fontSize: 11 }}
              className="fill-muted-foreground"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelFormatter={(label) => formatMonth(String(label))}
              formatter={(value, name) => {
                if (name === "revenue") {
                  return [formatCurrency(Number(value)), "Revenue"];
                }
                return [Number(value), "Units Sold"];
              }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="hsl(142 71% 45%)"
              strokeWidth={2}
              dot={{ fill: "hsl(142 71% 45%)", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
