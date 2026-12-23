"use client";

import { useEffect, useState } from "react";
import { ResultView } from "./ResultView";
import type { ProfileResult, Session } from "@/lib/types";

export function ResultLoader({
  sessionId,
  mode,
}: {
  sessionId: string;
  mode: "citizen" | "counselor";
}) {
  const [session, setSession] = useState<Session | null>(null);
  const [result, setResult] = useState<ProfileResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/sessions/${sessionId}`)
      .then(async (response) => {
        const data = (await response.json()) as {
          session?: Session;
          result?: ProfileResult | null;
        };
        if (!response.ok || !data.session) throw new Error("missing");
        if (data.session.status !== "completed" || !data.result) {
          setError("Bu sessiya hələ bitməyib.");
          setSession(data.session);
          return;
        }
        setSession(data.session);
        setResult(data.result);
      })
      .catch(() => setError("Nəticə tapılmadı."));
  }, [sessionId]);

  if (error) return <p className="rounded-2xl border border-line bg-card p-5">{error}</p>;
  if (!session || !result) return <p className="text-muted">Nəticə yüklənir…</p>;
  return <ResultView session={session} result={result} mode={mode} />;
}
