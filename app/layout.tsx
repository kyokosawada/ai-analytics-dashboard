import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Nav } from "@/components/nav";
import { DemoBanner } from "@/components/demo-banner";
import { DatasetProvider } from "@/lib/dataset-store";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AI Analytics Dashboard",
    template: "%s | AI Analytics Dashboard",
  },
  description:
    "Upload any dataset and get instant AI-powered charts, insights, and natural language queries.",
  openGraph: {
    title: "AI Analytics Dashboard",
    description: "Upload any dataset → get instant AI-powered charts and insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <DatasetProvider>
            <DemoBanner />
            <Nav />
            <main className="container mx-auto px-4 py-6">{children}</main>
          </DatasetProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
