"use client";

import {
  AlertTriangle,
  DollarSign,
  Package,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { DashboardStats } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface StatsCardsProps {
  stats: DashboardStats;
}

const statConfig = [
  {
    key: "totalRevenue" as const,
    label: "Total Revenue",
    icon: DollarSign,
    format: formatCurrency,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    key: "totalProfit" as const,
    label: "Total Profit",
    icon: TrendingUp,
    format: formatCurrency,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    key: "totalProducts" as const,
    label: "Total Products",
    icon: Package,
    format: formatNumber,
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    key: "lowStockCount" as const,
    label: "Low Stock Items",
    icon: AlertTriangle,
    format: formatNumber,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
];

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statConfig.map((config) => {
        const Icon = config.icon;
        const value = stats[config.key];

        return (
          <Card key={config.key} className="relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {config.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {config.format(value)}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.bg}`}
              >
                <Icon className={`h-5 w-5 ${config.color}`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
