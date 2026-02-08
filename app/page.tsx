import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, Upload, MessageSquare, Sparkles } from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Upload Any Dataset",
    description: "Drag and drop CSV, Excel, or JSON files. Data is parsed instantly in your browser.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Analysis",
    description: "Get instant summary stats, correlations, and recommended visualizations from Gemini AI.",
  },
  {
    icon: BarChart3,
    title: "Auto-Generated Charts",
    description: "AI picks the best chart types for your data — bar, line, pie, and area charts.",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Queries",
    description: "Ask questions in plain English like 'What were the top products by revenue in Q1?'",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      <section className="py-16 text-center max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Upload any dataset.
          <br />
          <span className="text-primary">Get instant AI insights.</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Drop a CSV, Excel, or JSON file and let AI generate charts, summary statistics,
          and answer your questions in natural language.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/dashboard">Try Demo</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/upload">Upload Data</Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-5xl pb-16">
        {features.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardContent className="pt-6">
              <Icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
