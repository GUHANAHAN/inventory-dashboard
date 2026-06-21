"use client";

import { useEffect, useState } from "react";
import { LoadingSpinner } from "./LoadingSpinner";
import { cn } from "@/lib/utils";

interface ChartContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function ChartContainer({ children, className }: ChartContainerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "flex h-72 items-center justify-center",
          className,
        )}
      >
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className={cn("h-72 min-w-0", className)}>{children}</div>
  );
}
