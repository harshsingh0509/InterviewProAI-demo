import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const BodySchema = z.object({
  role: z.string().min(2),
  questions: z.array(z.string()).min(1),
});

export async function POST(req: NextRequest) {
  const text = await req.text();
  const data = BodySchema.safeParse(JSON.parse(text || "{}"));
  if (!data.success) return NextResponse.json({ error: "invalid body" }, { status: 400 });

  // Use process.env.VAPI_API_KEY with Vapi REST to create a voice session.
  const sessionId = `demo_${Math.random().toString(36).slice(2, 10)}`;
  return NextResponse.json({ sessionId });
}
