import { getSessionByCode } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  const session = getSessionByCode(code);
  if (!session) return Response.json({ error: "Kod tapılmadı" }, { status: 404 });
  return Response.json({ id: session.id, code: session.code, status: session.status });
}
