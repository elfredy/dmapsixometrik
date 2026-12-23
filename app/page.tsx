import Link from "next/link";
import { Shell } from "@/components/Shell";
import { StartPanel } from "@/components/StartPanel";

export default function HomePage() {
  return (
    <Shell>
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <p className="mb-3 text-sm font-medium tracking-[0.16em] text-pine uppercase">
            8–12 dəqiqəlik canlı sessiya
          </p>
          <h1 className="max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
            İş axtaranın güclü tərəfini bir ekranda göstərin.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            Vətəndaş qısa suallara cavab verir. Məsləhətçi eyni sessiyanı ikinci ekranda canlı izləyir:
            cavablar, siqnallar və növbəti addım dərhal görünür.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["4 modul", "Kontekst, maraq, situasiya, hazırlıq"],
              ["İki çıxış", "Vətəndaş profili və məsləhətçi siqnalı"],
              ["İnsan qərarı", "Bal təkbaşına qərar vermir"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-line bg-card p-4">
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <StartPanel />
      </section>
      <section className="mt-10 rounded-3xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-serif text-2xl">Rəhbərlik üçün necə göstərmək olar</h2>
        <ol className="mt-4 grid gap-3 text-sm leading-6 text-muted sm:grid-cols-3">
          <li>
            <span className="font-medium text-ink">1. </span>
            Bir nəfər testi başladır və ekrandakı kodu deyir.
          </li>
          <li>
            <span className="font-medium text-ink">2. </span>
            İkinci pəncərədə məsləhətçi ekranı açılır və kod daxil edilir.
          </li>
          <li>
            <span className="font-medium text-ink">3. </span>
            Hər cavab ikinci ekranda dərhal görünür. Sonda iki ayrı nəticə açılır.
          </li>
        </ol>
        <p className="mt-4 text-sm text-muted">
          Məsləhətçi ekranına{" "}
          <Link className="text-pine underline" href="/meslehetci">
            buradan
          </Link>{" "}
          keçmək olar.
        </p>
      </section>
    </Shell>
  );
}
