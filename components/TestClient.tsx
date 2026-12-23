"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LAYERS,
  LIKERT_AGREE,
  LIKERT_INTEREST,
  QUESTIONS,
  TOTAL_QUESTIONS,
} from "@/lib/content";
import type { AnswerValue, Session, WorkValue } from "@/lib/types";

function formatAnswer(questionId: string, value: AnswerValue | undefined) {
  if (value === undefined) return "";
  const question = QUESTIONS.find((item) => item.id === questionId);
  if (!question) return "";
  if (question.kind === "rank" && Array.isArray(value)) {
    return value
      .map((id) => question.options.find((option) => option.id === id)?.label ?? id)
      .join(" → ");
  }
  if (question.kind === "likert") {
    const scale = question.scale === "interest" ? LIKERT_INTEREST : LIKERT_AGREE;
    return scale.find((option) => option.id === value)?.label ?? String(value);
  }
  if (question.kind === "attention" || question.kind === "single" || question.kind === "sjt") {
    return question.options.find((option) => option.id === value)?.label ?? String(value);
  }
  return String(value);
}

export function TestClient({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [index, setIndex] = useState(0);
  const [rank, setRank] = useState<WorkValue[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [shownAt, setShownAt] = useState(Date.now());

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/sessions/${sessionId}`)
      .then(async (response) => {
        const data = (await response.json()) as { session?: Session };
        if (!response.ok || !data.session) throw new Error("missing");
        if (cancelled) return;
        if (data.session.status === "completed") {
          router.replace(`/netice/${sessionId}`);
          return;
        }
        setSession(data.session);
        const firstOpen = QUESTIONS.findIndex((question) => !data.session?.answers[question.id]);
        setIndex(firstOpen === -1 ? QUESTIONS.length - 1 : firstOpen);
        setShownAt(Date.now());
      })
      .catch(() => setError("Sessiya tapılmadı. Ana səhifədən yenidən başlayın."));
    return () => {
      cancelled = true;
    };
  }, [router, sessionId]);

  const question = QUESTIONS[index];
  const layer = LAYERS.find((item) => item.id === question?.layer);
  const progress = useMemo(() => {
    const answered = session ? Object.keys(session.answers).length : 0;
    return Math.round((answered / TOTAL_QUESTIONS) * 100);
  }, [session]);

  async function submit(value: AnswerValue) {
    if (!question || saving) return;
    setSaving(true);
    setError("");
    const response = await fetch(`/api/sessions/${sessionId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: question.id, value, ms: Date.now() - shownAt }),
    });
    const data = (await response.json()) as { session?: Session; error?: string };
    if (!response.ok || !data.session) {
      setSaving(false);
      setError(data.error ?? "Cavab saxlanmadı.");
      return;
    }
    setSession(data.session);
    setRank([]);
    if (index >= QUESTIONS.length - 1) {
      const done = await fetch(`/api/sessions/${sessionId}`, { method: "POST" });
      setSaving(false);
      if (!done.ok) {
        setError("Nəticə hazırlanmadı. Bütün sualların cavablandığını yoxlayın.");
        return;
      }
      router.push(`/netice/${sessionId}`);
      return;
    }
    setIndex(index + 1);
    setShownAt(Date.now());
    setSaving(false);
  }

  if (error && !session) {
    return <p className="rounded-2xl border border-line bg-card p-5 text-copper">{error}</p>;
  }
  if (!session || !question) {
    return <p className="text-muted">Sessiya yüklənir…</p>;
  }

  const previous = index > 0 ? QUESTIONS[index - 1] : null;

  return (
    <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
      <aside className="rounded-3xl border border-line bg-card p-4">
        <p className="text-xs tracking-[0.16em] text-muted uppercase">Sessiya kodu</p>
        <p className="mt-1 font-serif text-3xl tracking-[0.18em]">{session.code}</p>
        <p className="mt-2 text-xs leading-5 text-muted">
          Bu kodu məsləhətçi ekranına yazın. Cavablar orada canlı görünəcək.
        </p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-sand">
          <div className="h-full bg-pine" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-muted">
          {Object.keys(session.answers).length} / {TOTAL_QUESTIONS} cavab
        </p>
        <ol className="mt-4 space-y-2">
          {LAYERS.map((item) => (
            <li
              key={item.id}
              className={`rounded-xl px-3 py-2 text-sm ${
                item.id === question.layer ? "bg-pine text-white" : "bg-paper text-muted"
              }`}
            >
              {item.id}. {item.short}
            </li>
          ))}
        </ol>
      </aside>

      <section className="rounded-3xl border border-line bg-card p-5 sm:p-7">
        <p className="text-sm text-pine">
          Modul {question.layer} · {layer?.name}
        </p>
        <p className="mt-2 text-sm text-muted">
          Sual {index + 1} / {TOTAL_QUESTIONS}
        </p>

        {question.kind === "sjt" ? (
          <p className="mt-4 rounded-2xl bg-paper p-4 text-sm leading-6">{question.scenario}</p>
        ) : null}

        <h1 className="mt-4 font-serif text-3xl leading-snug">
          {question.kind === "sjt" ? question.prompt : question.prompt}
        </h1>
        {"help" in question && question.help ? (
          <p className="mt-2 text-sm leading-6 text-muted">{question.help}</p>
        ) : null}
        {question.kind === "likert" ? (
          <p className="mt-2 text-sm text-muted">Bu fəaliyyət və ya fikir sizə nə qədər uyğundur?</p>
        ) : null}

        <div className="mt-6 grid gap-2">
          {question.kind === "rank" ? (
            <>
              <div className="grid gap-2 sm:grid-cols-2">
                {question.options.map((option) => {
                  const position = rank.indexOf(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setRank((current) => {
                          if (current.includes(option.id)) {
                            return current.filter((item) => item !== option.id);
                          }
                          if (current.length >= 3) return current;
                          return [...current, option.id];
                        });
                      }}
                      className={`rounded-2xl border px-4 py-3 text-left ${
                        position >= 0 ? "border-pine bg-pine text-white" : "border-line bg-paper"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-medium">{option.label}</span>
                        {position >= 0 ? <span>{position + 1}</span> : null}
                      </span>
                      <span className={`mt-1 block text-sm ${position >= 0 ? "text-white/80" : "text-muted"}`}>
                        {option.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={rank.length !== 3 || saving}
                onClick={() => submit(rank)}
                className="mt-2 rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
              >
                Seçimi təsdiqlə
              </button>
            </>
          ) : (
            (question.kind === "likert"
              ? question.scale === "interest"
                ? LIKERT_INTEREST
                : LIKERT_AGREE
              : question.options
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                disabled={saving}
                onClick={() => submit(option.id)}
                className="rounded-2xl border border-line bg-paper px-4 py-3 text-left hover:border-pine disabled:opacity-60"
              >
                {option.label}
              </button>
            ))
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={!previous || saving}
            onClick={() => {
              setIndex(index - 1);
              setShownAt(Date.now());
              setRank([]);
            }}
            className="text-sm text-muted disabled:opacity-40"
          >
            Əvvəlki sual
          </button>
          {session.answers[question.id] ? (
            <p className="text-xs text-muted">
              Saxlanıb: {formatAnswer(question.id, session.answers[question.id]?.value)}
            </p>
          ) : null}
        </div>
        {error ? <p className="mt-3 text-sm text-copper">{error}</p> : null}
      </section>
    </div>
  );
}
