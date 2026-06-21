"use client";

import { FileSpreadsheet, RotateCcw, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onUpload: (file: File) => Promise<boolean>;
  onReset: () => void;
  isLoading: boolean;
  error: string | null;
  fileName: string | null;
  isSampleData: boolean;
  onClearError: () => void;
}

export function FileUpload({
  onUpload,
  onReset,
  isLoading,
  error,
  fileName,
  isSampleData,
  onClearError,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      onClearError();
      await onUpload(file);
    },
    [onUpload, onClearError],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  return (
    <Card>
      <CardHeader
        title="Upload Inventory Data"
        description="Import your inventory from Excel or CSV files"
        action={
          !isSampleData && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to Sample
            </button>
          )
        }
      />

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !isLoading && inputRef.current?.click()}
        className={cn(
          "relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 transition-colors",
          isDragging
            ? "border-accent bg-accent/5"
            : "border-border hover:border-accent/50 hover:bg-muted/30",
          isLoading && "pointer-events-none opacity-60",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />

        {isLoading ? (
          <LoadingSpinner size="lg" />
        ) : (
          <>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Upload className="h-6 w-6 text-accent" />
            </div>
            <p className="text-sm font-medium text-foreground">
              Drag & drop your file here, or click to browse
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Supports .xlsx, .xls, and .csv files
            </p>
          </>
        )}
      </div>

      {fileName && !isSampleData && (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3">
          <FileSpreadsheet className="h-5 w-5 text-accent" />
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {fileName}
            </p>
            <p className="text-xs text-muted-foreground">
              File loaded successfully
            </p>
          </div>
        </div>
      )}

      {isSampleData && (
        <div className="mt-4 rounded-lg border border-border bg-muted/30 px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Currently displaying sample inventory data. Upload your own file to
            replace it.
          </p>
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3">
          <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}

      <div className="mt-4 rounded-lg border border-border bg-muted/20 px-4 py-3">
        <p className="text-xs font-medium text-muted-foreground">
          Expected columns
        </p>
        <p className="mt-1 text-xs text-muted-foreground/80">
          Product Name, Category, Stock, Price, Cost, Units Sold, Month
          (optional)
        </p>
      </div>
    </Card>
  );
}
