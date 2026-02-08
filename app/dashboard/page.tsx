import type { Metadata } from "next";
import dashboardConfig from "@/data/seed/dashboard-config.json";
import { ChartRenderer } from "@/components/charts/chart-renderer";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import type { ChartConfig, StatItem } from "@/lib/types";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const { summary, stats, charts } = dashboardConfig;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">{summary}</p>
      </div>

      <StatsGrid stats={stats as StatItem[]} />

      <div className="grid gap-4 md:grid-cols-2">
        {(charts as ChartConfig[]).map((chart, i) => (
          <ChartRenderer key={i} config={chart} />
        ))}
      </div>
    </div>
  );
}
