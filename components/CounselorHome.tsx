"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Row = {
  id: string;
  code: string;
  status: string;
  answered: number;
  top: string | null;
};

export function CounselorHome() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    const load = () => {
      fetch("/api/sessions")
        .then((response) => response.json())
        .then((data: { sessions?: Row[] }) => setRows(data.sessions ?? []))
        .catch(() => undefined);
    };
    load();
    const timer = setInterval(load, 2000);
    return () => clearInterval(timer);
  }, []);

  async function open(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch(`/api/sessions/code/${encodeURIComponent(code)}`);
    const data = (await response.json()) as { id?: string };
    if (!response.ok || !data.id) {
      setError("Bu kodla sessiya tapılmadı.");
      return;
    }
    router.push(`/meslehetci/${data.id}`);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <form onSubmit={open} className="rounded-3xl border border-line bg-card p-5">
        <h1 className="font-serif text-3xl">Canlı sessiya</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Vətəndaşın ekranındakı kodu daxil edin. Cavablar bu ekranda dərhal yenilənəcək.
        </p>
        <input
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          className="mt-4 w-full rounded-full border border-line bg-paper px-4 py-3 tracking-[0.18em] outline-none focus:border-pine"
          placeholder="SESSİYA KODU"
        />
        <button type="submit" className="mt-3 w-full rounded-full bg-pine px-4 py-3 text-sm font-semibold text-white">
          İzləməyə başla
        </button>
        {error ? <p className="mt-3 text-sm text-copper">{error}</p> : null}
      </form>
      <section className="rounded-3xl border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">Son sessiyalar</h2>
        <div className="mt-4 space-y-2">
          {rows.length === 0 ? <p className="text-sm text-muted">Hələ sessiya yoxdur.</p> : null}
          {rows.map((row) => (
            <Link
              key={row.id}
              href={`/meslehetci/${row.id}`}
              className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 text-sm"
            >
              <span className="font-medium tracking-[0.14em]">{row.code}</span>
              <span className="text-muted">
                {row.status === "completed" ? row.top ?? "Bitib" : `${row.answered} cavab`}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
