import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="border-b bg-amber-50 dark:bg-amber-950/20 px-4 py-2 text-center text-sm text-amber-800 dark:text-amber-200">
      <Info className="mr-1.5 inline h-3.5 w-3.5" />
      Demo mode — your uploads are processed in-memory and not stored. Data resets when you leave.
    </div>
  );
}
