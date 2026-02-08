import { z } from "zod";

export const chartConfigSchema = z.object({
  type: z.enum(["bar", "line", "pie", "area"]),
  title: z.string().describe("Short chart title"),
  description: z.string().describe("One sentence explaining the chart"),
  xKey: z.string().describe("Key for x-axis from the data"),
  yKeys: z.array(z.string()).describe("Keys for y-axis values"),
  data: z.array(z.record(z.string(), z.union([z.string(), z.number()]))).describe("Aggregated data for the chart, max 20 rows"),
});

export const analysisResultSchema = z.object({
  summary: z.string().describe("2-3 sentence overview of the dataset"),
  stats: z.array(
    z.object({
      label: z.string().describe("Stat name like 'Total Revenue' or 'Average Order'"),
      value: z.string().describe("Formatted value like '$1,234' or '42%'"),
      description: z.string().describe("One sentence context"),
    })
  ).describe("4-6 key statistics"),
  charts: z.array(chartConfigSchema).describe("3-5 recommended charts"),
});

export const queryResultSchema = z.object({
  answer: z.string().describe("Direct text answer to the question"),
  chart: chartConfigSchema.nullable().describe("Chart to visualize the answer, or null if not applicable"),
  explanation: z.string().describe("Brief explanation of how the answer was derived"),
});
