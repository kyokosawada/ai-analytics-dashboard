export interface DatasetRow {
  [key: string]: string | number | boolean | null;
}

export interface DatasetMeta {
  id: string;
  name: string;
  rowCount: number;
  columns: ColumnMeta[];
}

export interface ColumnMeta {
  name: string;
  type: "string" | "number" | "date" | "boolean";
  sampleValues: (string | number | boolean | null)[];
}

export interface ChartConfig {
  type: "bar" | "line" | "pie" | "area";
  title: string;
  description: string;
  xKey: string;
  yKeys: string[];
  data: Record<string, string | number>[];
}

export interface AnalysisResult {
  summary: string;
  stats: StatItem[];
  charts: ChartConfig[];
}

export interface StatItem {
  label: string;
  value: string;
  description: string;
}

export interface QueryResult {
  answer: string;
  chart: ChartConfig | null;
  explanation: string;
}
