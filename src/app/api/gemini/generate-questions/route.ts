import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const BodySchema = z.object({
  role: z.string().min(2),
});

export async function POST(req: NextRequest) {
  const text = await req.text();
  const data = BodySchema.safeParse(JSON.parse(text || "{}"));
  if (!data.success) return NextResponse.json({ error: "invalid body" }, { status: 400 });

  const role = data.data.role;

  // Placeholder Gemini call (replace with official SDK).
  const questions = [
    `Tell me about a project that best demonstrates your fit for ${role}.`,
    "How do you handle ambiguous requirements?",
    "Explain a challenging bug you solved and the root cause.",
    "What trade-offs did you consider in your system design decisions?",
    "How do you ensure performance and reliability under load?",
    "Describe a time you gave or received tough feedback.",
    "What metrics would you track to measure success in this role?",
    "Walk through your approach to a new problem, end to end."
  ];

  return NextResponse.json({ questions });
}
