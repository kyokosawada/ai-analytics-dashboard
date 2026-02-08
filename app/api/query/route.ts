import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { queryResultSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { question, columns, sampleRows, rowCount } = await request.json();

    if (!question || !columns) {
      return NextResponse.json({ error: "Missing question or columns" }, { status: 400 });
    }

    const prompt = `You are a data analyst assistant. Answer the user's question about their dataset.

Dataset info:
- Total rows: ${rowCount}
- Columns: ${JSON.stringify(columns)}
- Data (first ${sampleRows.length} rows): ${JSON.stringify(sampleRows)}

User question: "${question}"

Provide:
1. A clear text answer to the question
2. If the answer can be visualized, include a chart config with pre-computed data (max 15 data points). Set chart to null if a chart doesn't make sense for this question.
3. A brief explanation of how you derived the answer

Base your answer on the actual data provided. If the data is insufficient, say so.`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(queryResultSchema),
      },
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json({ error: "Empty response from AI" }, { status: 500 });
    }

    const parsed = queryResultSchema.parse(JSON.parse(text));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Query API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Query failed" },
      { status: 500 }
    );
  }
}
