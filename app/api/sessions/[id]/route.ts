import { completeSession, getSession, saveAnswer } from "@/lib/store";
import { scoreSession } from "@/lib/score";
import type { AnswerValue } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const session = getSession(id);
  if (!session) return Response.json({ error: "Sessiya tapılmadı" }, { status: 404 });
  return Response.json({
    session,
    result: session.status === "completed" ? scoreSession(session) : null,
  });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    questionId?: string;
    value?: AnswerValue;
    ms?: number;
  };
  if (!body.questionId || body.value === undefined) {
    return Response.json({ error: "Cavab natamamdır" }, { status: 400 });
  }
  const session = saveAnswer(id, body.questionId, body.value, body.ms ?? 0);
  if (!session) return Response.json({ error: "Cavab qəbul edilmədi" }, { status: 400 });
  return Response.json({ session });
}

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const session = completeSession(id);
  if (!session) {
    return Response.json({ error: "Bütün suallar cavablanmayıb" }, { status: 400 });
  }
  return Response.json({ session, result: scoreSession(session) });
}
