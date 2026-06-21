"use client";

import { useCallback, useState } from "react";
import { LowStockTable } from "@/components/dashboard/LowStockTable";
import { MonthlySalesChart } from "@/components/dashboard/MonthlySalesChart";
import { ProfitByProductChart } from "@/components/dashboard/ProfitByProductChart";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { StockDistributionChart } from "@/components/dashboard/StockDistributionChart";
import { TopSellingTable } from "@/components/dashboard/TopSellingTable";
import { Header, Sidebar } from "@/components/layout/Sidebar";
import { FileUpload } from "@/components/upload/FileUpload";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useInventoryData } from "@/hooks/useInventoryData";

export function Dashboard() {
  const {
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
  } = useInventoryData();

  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = useCallback((section: string) => {
    setActiveSection(section);
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          fileName={fileName}
          isSampleData={isSampleData}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
            {isLoading && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-8 shadow-lg">
                  <LoadingSpinner size="lg" />
                  <p className="text-sm text-muted-foreground">
                    Processing file...
                  </p>
                </div>
              </div>
            )}

            <section id="overview">
              <StatsCards stats={stats} />
            </section>

            <section id="upload">
              <FileUpload
                onUpload={uploadFile}
                onReset={resetToSample}
                isLoading={isLoading}
                error={error}
                fileName={fileName}
                isSampleData={isSampleData}
                onClearError={() => setError(null)}
              />
            </section>

            <section id="analytics" className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Analytics
                </h2>
                <p className="text-sm text-muted-foreground">
                  Visual insights from your inventory data
                </p>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <ProfitByProductChart data={profitByProduct} />
                <StockDistributionChart data={stockDistribution} />
              </div>
              <MonthlySalesChart data={monthlySales} />
            </section>

            <section id="inventory" className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Inventory Tables
                </h2>
                <p className="text-sm text-muted-foreground">
                  Detailed product performance and stock alerts
                </p>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <TopSellingTable data={topSelling} />
                <LowStockTable data={lowStock} />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
