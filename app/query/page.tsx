"use client";

import { useDataset } from "@/lib/dataset-store";
import { QueryInterface } from "@/components/query-interface";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import Link from "next/link";

export default function QueryPage() {
  const { meta, rows } = useDataset();

  if (!meta) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Upload className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">No dataset loaded</h2>
        <p className="text-muted-foreground mt-1 mb-4">Upload a file first to ask questions about your data.</p>
        <Button asChild>
          <Link href="/upload">Upload Dataset</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Query: {meta.name}</h1>
        <p className="text-muted-foreground mt-1">
          Ask questions about your data in plain English.
        </p>
      </div>
      <QueryInterface meta={meta} rows={rows} />
    </div>
  );
}
