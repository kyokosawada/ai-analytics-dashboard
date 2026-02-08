"use client";

import { useEffect, useState } from "react";
import { useDataset } from "@/lib/dataset-store";
import { ChartRenderer } from "@/components/charts/chart-renderer";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/data-table";
import { ExportCSVButton } from "@/components/export-button";
import { AlertCircle, Loader2, Upload } from "lucide-react";
import Link from "next/link";
import type { AnalysisResult } from "@/lib/types";

export default function AnalyzePage() {
  const { meta, rows } = useDataset();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!meta || rows.length === 0) return;

    const analyze = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            columns: meta.columns,
            sampleRows: rows.slice(0, 50),
            rowCount: meta.rowCount,
          }),
        });
        if (!res.ok) throw new Error("Analysis failed");
        const data = await res.json();
        setResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Analysis failed");
      } finally {
        setLoading(false);
      }
    };

    analyze();
  }, [meta, rows]);

  if (!meta) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Upload className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">No dataset loaded</h2>
        <p className="text-muted-foreground mt-1 mb-4">Upload a file first to see AI-powered analysis.</p>
        <Button asChild>
          <Link href="/upload">Upload Dataset</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analysis: {meta.name}</h1>
        <p className="text-muted-foreground mt-1">
          {meta.rowCount} rows, {meta.columns.length} columns
        </p>
      </div>

      {loading && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing with AI...
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 rounded-lg" />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-[350px] rounded-lg" />
            ))}
          </div>
        </div>
      )}

      {error && (
        <Card className="border-destructive">
          <CardContent className="flex items-center gap-2 pt-6 text-destructive">
            <AlertCircle className="h-4 w-4" />
            {error}
          </CardContent>
        </Card>
      )}

      {result && (
        <>
          <p className="text-muted-foreground">{result.summary}</p>
          <StatsGrid stats={result.stats} />
          <Tabs defaultValue="charts">
            <TabsList>
              <TabsTrigger value="charts">Charts</TabsTrigger>
              <TabsTrigger value="data">Raw Data</TabsTrigger>
            </TabsList>
            <TabsContent value="charts">
              <div className="grid gap-4 md:grid-cols-2">
                {result.charts.map((chart, i) => (
                  <ChartRenderer key={i} config={chart} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="data">
              <DataTable data={rows} />
            </TabsContent>
          </Tabs>
          <div className="flex gap-2">
            <ExportCSVButton data={rows} filename={`${meta.name}-export.csv`} />
            <Button asChild variant="outline">
              <Link href="/query">Ask Questions</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/upload">Upload Another</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
