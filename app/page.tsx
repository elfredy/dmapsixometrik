import Link from "next/link";
import { Shell } from "@/components/Shell";
import { StartPanel } from "@/components/StartPanel";

const RESEARCH = [
  {
    place: "Almaniya",
    took: "Uzun test əvəzinə qısa modul",
    why: "MySkills 3–4 saat çəkirdi və 2022-ci ildə dayandırıldı. Check-U və peşə psixologiyası xidməti isə nəticənin məsləhətçi üçün izah olunmasını vacib sayır.",
  },
  {
    place: "Böyük Britaniya",
    took: "5–10 dəqiqəlik istiqamət sorğusu",
    why: "12 bölməlik Skills Health Check ləğv edilib. Aktiv alət qısa sorğudur, yarımçıq saxlamağa və ekran oxuyucuya imkan verir.",
  },
  {
    place: "ABŞ və Finlandiya",
    took: "Maraq və iş dəyərləri",
    why: "O*NET maraq və iş dəyəri modelləri karyera kəşfi üçündür. Finlandiya uyğunlaşdırması göstərir ki, başqa dilə keçiddə sadə tərcümə kifayət etmir.",
  },
  {
    place: "Fransa",
    took: "Rəqəmsal rahatlıq və situasiya",
    why: "Pix emploi rəqəmsal muxtariyyəti yoxlayır. Diagoriente və MRS isə diplomdan kənar bacarığı gündəlik və iş situasiyası ilə üzə çıxarır.",
  },
  {
    place: "Niderland",
    took: "İş axtarışına hazırlıq",
    why: "Werkverkenner işə qayıtmağa inam, motivasiya və maneələri ölçür. Nəticə məsləhətçi söhbəti ilə birlikdə istifadə olunur.",
  },
  {
    place: "Belçika",
    took: "Qısa axın və ilkin triaj",
    why: "VDAB Oriënt sual sayını və müddəti azaldıb. Forem isə rəqəmsal girişi əvvəlcədən yoxlayır ki, xidmət uyğun formada göstərilsin.",
  },
  {
    place: "Estoniya",
    took: "Yekun qərar məsləhətçidə qalır",
    why: "OTT sistemi məsləhətçiyə ehtimal və əsas amilləri göstərir. 2025-ci il qiymətləndirməsinə görə yekun qərarı məsləhətçi verir.",
  },
  {
    place: "Cənubi Koreya",
    took: "Hazırlıq aşağıdırsa, əvvəl dəstək",
    why: "Worknet iş axtarışına hazırlığı ayrıca ölçür. Hazırlığı aşağı olan şəxs əvvəlcə motivasiya və dəstək addımına yönəldilir.",
  },
];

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
            cavablar, siqnallar və növbəti addım dərhal görünür. Demo, dövlət məşğulluq xidmətlərində
            işləyən qısa qiymətləndirmə təcrübəsinə əsaslanır.
          </p>
          <a href="#arashdirma" className="mt-4 inline-block text-sm font-medium text-pine underline">
            Hansı ölkələrdən nə götürülüb
          </a>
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
      <section id="arashdirma" className="mt-10 rounded-3xl border border-line bg-card p-5 sm:p-6">
        <p className="text-sm font-medium tracking-[0.16em] text-pine uppercase">Araşdırmanın əsası</p>
        <h2 className="mt-2 font-serif text-2xl sm:text-3xl">Bu demo hansı təcrübədən çıxıb</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          Əvvəlcə OECD, Avropa Komissiyası və bir sıra ölkələrin dövlət məşğulluq xidmətləri
          araşdırılıb. Aşağıdakı dərslər demonun müddətini, modullarını və nəticə formasını müəyyən
          edib. Suallar bu demo üçün yazılıb; həmin ölkələrin rəsmi testləri köçürülməyib.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {RESEARCH.map((item) => (
            <article key={item.place} className="rounded-2xl bg-paper p-4">
              <p className="text-xs font-medium tracking-[0.14em] text-pine uppercase">{item.place}</p>
              <h3 className="mt-1 font-medium">{item.took}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.why}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted">
          Əlavə olaraq Sinqapur, Kanada və Avstraliyada qısa karyera sorğuları və şəffaf olmayan bal
          hədlərinin tənqidi nəzərdən keçirilib. Cənubi Afrika üzrə Dünya Bankı sınağı isə nəticənin
          güclü tərəf kimi təqdim olunmasının məşğulluğa təsirini göstərib.
        </p>
      </section>
      <section className="mt-6 rounded-3xl border border-line bg-card p-5 sm:p-6">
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
