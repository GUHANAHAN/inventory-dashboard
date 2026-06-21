"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardHeader } from "@/components/ui/Card";
import { ChartContainer } from "@/components/ui/ChartContainer";
import type { StockDistribution } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

const COLORS = [
  "hsl(217 91% 60%)",
  "hsl(142 71% 45%)",
  "hsl(38 92% 50%)",
  "hsl(280 67% 60%)",
  "hsl(0 72% 51%)",
  "hsl(199 89% 48%)",
];

interface StockDistributionChartProps {
  data: StockDistribution[];
}

export function StockDistributionChart({ data }: StockDistributionChartProps) {
  return (
    <Card className="h-full">
      <CardHeader
        title="Stock Distribution"
        description="Inventory levels by category"
      />
      <ChartContainer>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value) => [formatNumber(Number(value)), "Units"]}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {data.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-1.5 text-xs">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-muted-foreground">{entry.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
