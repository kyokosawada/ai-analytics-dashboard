import Papa from "papaparse";
import ExcelJS from "exceljs";
import type { DatasetRow } from "./types";

export async function parseCSV(file: File): Promise<DatasetRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results.data as DatasetRow[]),
      error: (err) => reject(err),
    });
  });
}

export async function parseExcel(file: File): Promise<DatasetRow[]> {
  const buffer = await file.arrayBuffer();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);

  const sheet = workbook.worksheets[0];
  if (!sheet || sheet.rowCount < 2) return [];

  const headers: string[] = [];
  sheet.getRow(1).eachCell((cell, colNumber) => {
    headers[colNumber - 1] = String(cell.value ?? `col_${colNumber}`);
  });

  const rows: DatasetRow[] = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const obj: DatasetRow = {};
    row.eachCell((cell, colNumber) => {
      const key = headers[colNumber - 1];
      if (key) obj[key] = cell.value as string | number | boolean | null;
    });
    rows.push(obj);
  });

  return rows;
}

export async function parseJSON(file: File): Promise<DatasetRow[]> {
  const text = await file.text();
  const data = JSON.parse(text);
  if (Array.isArray(data)) return data;
  throw new Error("JSON must be an array of objects");
}

export async function parseFile(file: File): Promise<DatasetRow[]> {
  const name = file.name.toLowerCase();
  if (name.endsWith(".csv")) return parseCSV(file);
  if (name.endsWith(".xlsx") || name.endsWith(".xls")) return parseExcel(file);
  if (name.endsWith(".json")) return parseJSON(file);
  throw new Error(`Unsupported file type: ${name}`);
}
