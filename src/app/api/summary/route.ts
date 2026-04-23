import { NextResponse } from "next/server";
import { DEFAULT_GEMINI_MODEL } from "@/features/ai-summary/constants";
import {
  aiSummaryInputSchema,
  aiSummaryResponseSchema,
  aiSummarySchema,
  buildPrompt,
} from "@/features/ai-summary/services/prompt";

export const dynamic = "force-dynamic";

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: { message?: string };
};

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "GEMINI_API_KEY no está configurada. Revisa .env.local o usa NEXT_PUBLIC_AI_PROVIDER=local.",
      },
      { status: 500 },
    );
  }

  const model = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Cuerpo de la petición inválido (JSON esperado)." },
      { status: 400 },
    );
  }

  const parsedInput = aiSummaryInputSchema.safeParse(rawBody);
  if (!parsedInput.success) {
    return NextResponse.json(
      { error: "Input inválido.", details: parsedInput.error.issues },
      { status: 400 },
    );
  }

  const prompt = buildPrompt(parsedInput.data);

  const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  let geminiResponse: Response;
  try {
    geminiResponse = await fetch(geminiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: aiSummaryResponseSchema,
          temperature: 0.4,
        },
      }),
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudo conectar con Gemini.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 502 },
    );
  }

  if (!geminiResponse.ok) {
    const errorText = await geminiResponse.text();
    return NextResponse.json(
      {
        error: `Gemini respondió ${geminiResponse.status}.`,
        details: errorText.slice(0, 500),
      },
      { status: 502 },
    );
  }

  const payload = (await geminiResponse.json()) as GeminiResponse;
  const text = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    return NextResponse.json(
      { error: "Gemini no devolvió contenido." },
      { status: 502 },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(text);
  } catch {
    return NextResponse.json(
      { error: "La respuesta de Gemini no es JSON válido." },
      { status: 502 },
    );
  }

  const summaryResult = aiSummarySchema.safeParse(parsedJson);
  if (!summaryResult.success) {
    return NextResponse.json(
      {
        error: "La respuesta de Gemini no cumple el schema esperado.",
        details: summaryResult.error.issues,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ summary: summaryResult.data, model });
}
