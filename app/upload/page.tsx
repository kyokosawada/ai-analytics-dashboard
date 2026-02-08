import type { Metadata } from "next";
import { FileUploader } from "@/components/file-uploader";

export const metadata: Metadata = { title: "Upload" };

export default function UploadPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Upload Dataset</h1>
        <p className="text-muted-foreground mt-1">
          Upload a CSV, Excel, or JSON file to get instant AI-powered analysis.
        </p>
      </div>
      <FileUploader />
    </div>
  );
}
