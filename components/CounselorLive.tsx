"use client";

import { useEffect, useState } from "react";
import { QUESTIONS, LIKERT_AGREE, LIKERT_INTEREST, TOTAL_QUESTIONS } from "@/lib/content";
import { ResultView } from "./ResultView";
import type { AnswerValue, ProfileResult, Session } from "@/lib/types";

function labelFor(questionId: string, value: AnswerValue) {
  const question = QUESTIONS.find((item) => item.id === questionId);
  if (!question) return String(value);
  if (question.kind === "rank" && Array.isArray(value)) {
    return value
      .map((id) => question.options.find((option) => option.id === id)?.label ?? id)
      .join(" → ");
  }
  if (question.kind === "likert") {
    const scale = question.scale === "interest" ? LIKERT_INTEREST : LIKERT_AGREE;
    return scale.find((option) => option.id === value)?.label ?? String(value);
  }
  if (question.kind === "sjt" || question.kind === "single" || question.kind === "attention") {
    return question.options.find((option) => option.id === value)?.label ?? String(value);
  }
  return String(value);
}

export function CounselorLive({ sessionId }: { sessionId: string }) {
  const [session, setSession] = useState<Session | null>(null);
  const [result, setResult] = useState<ProfileResult | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const source = new EventSource(`/api/sessions/${sessionId}/stream`);
    source.onmessage = (event) => {
      const data = JSON.parse(event.data) as { session: Session; result: ProfileResult };
      setSession(data.session);
      setResult(data.result);
      setLive(true);
    };
    source.onerror = () => setLive(false);
    return () => source.close();
  }, [sessionId]);

  if (!session || !result) return <p className="text-muted">Canlı sessiya gözlənilir…</p>;

  if (session.status === "completed") {
    return <ResultView session={session} result={result} mode="counselor" />;
  }

  const answered = QUESTIONS.filter((question) => session.answers[question.id]);
  const current = QUESTIONS[Math.min(session.currentIndex, QUESTIONS.length - 1)];

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-line bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-pine">{live ? "Canlı bağlantı" : "Bağlantı yenilənir"}</p>
            <h1 className="font-serif text-4xl tracking-[0.12em]">{session.code}</h1>
          </div>
          <p className="text-sm text-muted">
            {answered.length} / {TOTAL_QUESTIONS} cavab
          </p>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand">
          <div
            className="h-full bg-copper transition-all"
            style={{ width: `${(answered.length / TOTAL_QUESTIONS) * 100}%` }}
          />
        </div>
        <p className="mt-4 text-sm leading-6">
          İndiki sual: {current ? current.prompt : "Sessiya tamamlanır"}
        </p>
      </section>

      <section className="rounded-3xl border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">Gələn cavablar</h2>
        <ol className="mt-4 space-y-2">
          {answered.length === 0 ? <li className="text-sm text-muted">Hələ cavab yoxdur.</li> : null}
          {answered.map((question, index) => (
            <li key={question.id} className="rounded-2xl bg-paper px-4 py-3 text-sm leading-6">
              <span className="text-muted">{index + 1}. </span>
              {question.kind === "sjt" ? question.scenario : question.prompt}
              <span className="mt-1 block font-medium">
                {labelFor(question.id, session.answers[question.id].value)}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
