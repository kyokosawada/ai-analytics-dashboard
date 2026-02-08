"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileSpreadsheet, AlertCircle, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDataset } from "@/lib/dataset-store";
import { parseFile } from "@/lib/parsers";
import { useRouter } from "next/navigation";

export function FileUploader() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { setDataset } = useDataset();
  const router = useRouter();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setError(null);
      setLoading(true);

      try {
        const rows = await parseFile(file);
        if (rows.length === 0) {
          setError("File is empty or could not be parsed.");
          return;
        }
        setDataset(file.name, rows);
        router.push("/analyze");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to parse file");
      } finally {
        setLoading(false);
      }
    },
    [setDataset, router]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "application/vnd.ms-excel": [".xls"],
      "application/json": [".json"],
    },
    maxFiles: 1,
    disabled: loading,
  });

  return (
    <div className="space-y-4">
      <Card
        {...getRootProps()}
        className={`cursor-pointer border-2 border-dashed transition-colors ${
          isDragActive ? "border-primary bg-primary/5" : "hover:border-primary/50"
        }`}
      >
        <CardContent className="flex flex-col items-center justify-center py-16">
          <input {...getInputProps()} />
          {loading ? (
            <>
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="mt-4 text-sm text-muted-foreground">Parsing file...</p>
            </>
          ) : (
            <>
              <Upload className="h-10 w-10 text-muted-foreground" />
              <p className="mt-4 font-medium">
                {isDragActive ? "Drop your file here" : "Drag & drop a file, or click to browse"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Supports CSV, Excel (.xlsx), and JSON
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {error && (
        <div className="flex items-center gap-2 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">Or try with our sample data</p>
        <Button
          variant="outline"
          onClick={() => router.push("/dashboard")}
        >
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          View Sample Dashboard
        </Button>
      </div>
    </div>
  );
}
