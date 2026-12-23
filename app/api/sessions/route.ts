import { createSession, listSessions } from "@/lib/store";
import { scoreSession } from "@/lib/score";

export const dynamic = "force-dynamic";

export async function GET() {
  const sessions = listSessions().map((session) => ({
    id: session.id,
    code: session.code,
    status: session.status,
    answered: Object.keys(session.answers).length,
    updatedAt: session.updatedAt,
    top: session.status === "completed" ? scoreSession(session).topInterests[0]?.label ?? null : null,
  }));
  return Response.json({ sessions });
}

export async function POST() {
  const session = createSession();
  return Response.json({ id: session.id, code: session.code });
}
