"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartRenderer } from "@/components/charts/chart-renderer";
import { Loader2, Send, Lightbulb } from "lucide-react";
import type { DatasetMeta, DatasetRow, QueryResult } from "@/lib/types";

const SUGGESTIONS = [
  "What are the top 5 products by revenue?",
  "Show revenue trend by month",
  "Which region has the highest sales?",
  "What is the profit margin by category?",
  "Compare revenue vs cost by product",
];

interface QueryEntry {
  question: string;
  result: QueryResult;
}

export function QueryInterface({ meta, rows }: { meta: DatasetMeta; rows: DatasetRow[] }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<QueryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  const ask = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          columns: meta.columns,
          sampleRows: rows.slice(0, 50),
          rowCount: meta.rowCount,
        }),
      });
      if (!res.ok) throw new Error("Query failed");
      const result = await res.json();
      setHistory((prev) => [{ question: q, result }, ...prev]);
      setQuestion("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Query failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about your data..."
          className="min-h-[80px]"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              ask(question);
            }
          }}
          disabled={loading}
        />
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            <Lightbulb className="h-4 w-4 text-muted-foreground mt-0.5" />
            {SUGGESTIONS.slice(0, 3).map((s) => (
              <button
                key={s}
                onClick={() => ask(s)}
                disabled={loading}
                className="text-xs text-muted-foreground hover:text-foreground border rounded-full px-2 py-0.5 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          <Button onClick={() => ask(question)} disabled={loading || !question.trim()} size="sm">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            <span className="ml-1.5">Ask</span>
          </Button>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="space-y-4">
        {history.map((entry, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {entry.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{entry.result.answer}</p>
              {entry.result.chart && <ChartRenderer config={entry.result.chart} />}
              <p className="text-xs text-muted-foreground">{entry.result.explanation}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
