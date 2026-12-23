import type { ProfileResult, Session } from "@/lib/types";

function Bar({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted">{score}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-sand">
        <div className="h-full rounded-full bg-pine" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

export function ResultView({
  session,
  result,
  mode,
}: {
  session: Session;
  result: ProfileResult;
  mode: "citizen" | "counselor";
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-line bg-card p-5 sm:p-7">
        <p className="text-sm text-pine">
          {mode === "citizen" ? "Sizin profiliniz" : "Məsləhətçi görünüşü"} · kod {session.code}
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">
          {result.topInterests.map((item) => item.label).join(" · ") || "Profil hazırlanır"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Məqsəd: {result.goalLabel}. Əsas şərt: {result.conditionLabel}. Rəqəmsal rahatlıq:{" "}
          {result.digitalLabel}.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-3xl border border-line bg-card p-5">
          <h2 className="font-serif text-2xl">Maraq profili</h2>
          <div className="mt-4 space-y-3">
            {result.riasec.map((item) => (
              <Bar key={item.key} label={item.label} score={item.score} />
            ))}
          </div>
        </section>
        <section className="rounded-3xl border border-line bg-card p-5">
          <h2 className="font-serif text-2xl">İş dəyərləri və situasiyalar</h2>
          <ol className="mt-4 space-y-2 text-sm">
            {result.values.map((item) => (
              <li key={item.key} className="rounded-xl bg-paper px-3 py-2">
                {item.rank}. {item.label}
              </li>
            ))}
          </ol>
          <div className="mt-4 space-y-3">
            {result.sjt.map((item) => (
              <Bar key={item.key} label={item.label} score={item.score} />
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-3xl border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">Uyğun istiqamətlər</h2>
        <p className="mt-2 text-sm text-muted">
          Bunlar rəsmi vakansiya təyinatı deyil. Hər istiqamətin səbəbi cavablarınızdan çıxır.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {result.directions.map((item) => (
            <article key={item.title} className="rounded-2xl bg-paper p-4">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Niyə: {item.why}.</p>
              <p className="mt-2 text-sm leading-6">{item.nextStep}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">{result.readiness.label}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{result.readiness.note}</p>
      </section>

      {mode === "counselor" ? (
        <section className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl border border-line bg-card p-5">
            <h2 className="font-serif text-xl">Siqnallar</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {result.counselor.signals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-card p-5">
            <h2 className="font-serif text-xl">Müsahibə sualları</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {result.counselor.interview.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-card p-5">
            <h2 className="font-serif text-xl">Uyğun tədbir</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {result.counselor.measures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-muted">
              Yekun tövsiyəni məsləhətçi verir. Bu siyahı avtomatik qərar deyil.
            </p>
          </div>
        </section>
      ) : null}

      {result.flags.length > 0 && mode === "counselor" ? (
        <section className="rounded-3xl border border-copper/30 bg-card p-5">
          <h2 className="font-serif text-xl">Keyfiyyət qeydləri</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            {result.flags.map((flag) => (
              <li key={flag.id}>
                <span className="font-medium">{flag.label}. </span>
                {flag.detail}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
