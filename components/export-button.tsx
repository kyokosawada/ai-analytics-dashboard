"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import type { DatasetRow } from "@/lib/types";

export function ExportCSVButton({ data, filename = "export.csv" }: { data: DatasetRow[]; filename?: string }) {
  const exportCSV = () => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        headers.map((h) => {
          const val = String(row[h] ?? "");
          return val.includes(",") ? `"${val}"` : val;
        }).join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="outline" size="sm" onClick={exportCSV}>
      <Download className="mr-1.5 h-4 w-4" />
      Export CSV
    </Button>
  );
}
