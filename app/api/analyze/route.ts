import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { analysisResultSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { columns, sampleRows, rowCount } = await request.json();

    if (!columns || !sampleRows) {
      return NextResponse.json({ error: "Missing columns or sampleRows" }, { status: 400 });
    }

    const prompt = `You are a data analyst. Analyze this dataset and provide insights.

Dataset info:
- Total rows: ${rowCount}
- Columns: ${JSON.stringify(columns)}
- Sample data (first ${sampleRows.length} rows): ${JSON.stringify(sampleRows)}

Provide:
1. A 2-3 sentence summary of what this dataset contains
2. 4-6 key statistics (totals, averages, counts, percentages)
3. 3-5 recommended charts with pre-aggregated data ready to plot (max 20 data points per chart)

For charts, aggregate the sample data yourself — compute sums, averages, or counts as needed.
Use descriptive titles. Pick chart types that best represent each insight.`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(analysisResultSchema),
      },
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json({ error: "Empty response from AI" }, { status: 500 });
    }

    const parsed = analysisResultSchema.parse(JSON.parse(text));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Analyze API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "AI processing failed" },
      { status: 500 }
    );
  }
}
