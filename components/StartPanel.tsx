"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function StartPanel() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/sessions", { method: "POST" });
    const data = (await response.json()) as { id?: string };
    if (!data.id) {
      setBusy(false);
      setError("Sessiya açıla bilmədi.");
      return;
    }
    router.push(`/test/${data.id}`);
  }

  async function resume(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch(`/api/sessions/code/${encodeURIComponent(code)}`);
    const data = (await response.json()) as { id?: string; status?: string };
    if (!response.ok || !data.id) {
      setError("Bu kodla sessiya tapılmadı.");
      return;
    }
    router.push(data.status === "completed" ? `/netice/${data.id}` : `/test/${data.id}`);
  }

  return (
    <div className="rounded-3xl border border-line bg-card p-5 shadow-[0_20px_50px_rgba(28,36,33,0.06)] sm:p-6">
      <h2 className="font-serif text-2xl">Sessiyanı başladın</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Ad və şəxsiyyət məlumatı soruşulmur. Cavablar yalnız bu sessiyanın kodu ilə, server işlədiyi
        müddətdə saxlanılır.
      </p>
      <button
        type="button"
        onClick={start}
        disabled={busy}
        className="mt-5 w-full rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white hover:bg-pine-dark disabled:opacity-60"
      >
        {busy ? "Sessiya açılır…" : "Testə başla"}
      </button>
      <form onSubmit={resume} className="mt-5 border-t border-line pt-4">
        <label className="text-sm font-medium" htmlFor="code">
          Yarımçıq sessiyaya qayıt
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="code"
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            placeholder="Məsələn, K7M2QP"
            className="w-full rounded-full border border-line bg-paper px-4 py-2 text-sm tracking-[0.18em] outline-none focus:border-pine"
          />
          <button type="submit" className="rounded-full border border-line px-4 py-2 text-sm hover:bg-sand">
            Aç
          </button>
        </div>
      </form>
      {error ? <p className="mt-3 text-sm text-copper">{error}</p> : null}
    </div>
  );
}
