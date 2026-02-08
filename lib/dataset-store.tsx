"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { DatasetRow, DatasetMeta, ColumnMeta } from "./types";

interface DatasetState {
  meta: DatasetMeta | null;
  rows: DatasetRow[];
  setDataset: (name: string, rows: DatasetRow[]) => void;
  clearDataset: () => void;
}

const DatasetContext = createContext<DatasetState | null>(null);

function inferColumnType(values: (string | number | boolean | null)[]): ColumnMeta["type"] {
  const nonNull = values.filter((v) => v !== null && v !== "");
  if (nonNull.length === 0) return "string";
  if (nonNull.every((v) => typeof v === "number" || !isNaN(Number(v)))) return "number";
  if (nonNull.every((v) => typeof v === "boolean" || v === "true" || v === "false")) return "boolean";
  if (nonNull.every((v) => !isNaN(Date.parse(String(v))))) return "date";
  return "string";
}

export function DatasetProvider({ children }: { children: ReactNode }) {
  const [meta, setMeta] = useState<DatasetMeta | null>(null);
  const [rows, setRows] = useState<DatasetRow[]>([]);

  const setDataset = (name: string, newRows: DatasetRow[]) => {
    if (newRows.length === 0) return;

    const columnNames = Object.keys(newRows[0]);
    const columns: ColumnMeta[] = columnNames.map((col) => {
      const values = newRows.slice(0, 50).map((row) => row[col]);
      return {
        name: col,
        type: inferColumnType(values),
        sampleValues: values.slice(0, 5),
      };
    });

    setMeta({
      id: crypto.randomUUID(),
      name,
      rowCount: newRows.length,
      columns,
    });
    setRows(newRows);
  };

  const clearDataset = () => {
    setMeta(null);
    setRows([]);
  };

  return (
    <DatasetContext.Provider value={{ meta, rows, setDataset, clearDataset }}>
      {children}
    </DatasetContext.Provider>
  );
}

export function useDataset() {
  const ctx = useContext(DatasetContext);
  if (!ctx) throw new Error("useDataset must be used within DatasetProvider");
  return ctx;
}
