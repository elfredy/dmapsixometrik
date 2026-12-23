import {
  GOAL_LABELS,
  QUESTIONS,
  RIASEC_LABELS,
  SJT_LABELS,
  TOTAL_QUESTIONS,
  VALUE_LABELS,
} from "./content";
import { DIRECTIONS } from "./directions";
import type {
  Band,
  Goal,
  ProfileResult,
  Riasec,
  Session,
  SjtDimension,
  WorkValue,
} from "./types";

const RIASEC_KEYS: Riasec[] = ["R", "I", "A", "S", "E", "C"];
const SJT_KEYS: SjtDimension[] = ["uygunlasma", "qerar", "stress", "musteri"];

function band(score: number): Band {
  if (score >= 67) return "yuxarı";
  if (score >= 34) return "orta";
  return "aşağı";
}

function asString(session: Session, id: string): string | null {
  const value = session.answers[id]?.value;
  return typeof value === "string" ? value : null;
}

function likert(session: Session, id: string): number | null {
  const raw = asString(session, id);
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function scaleTo100(sum: number, count: number): number {
  if (count === 0) return 0;
  const min = count;
  const max = count * 5;
  return Math.round(((sum - min) / (max - min)) * 100);
}

export function scoreSession(session: Session): ProfileResult {
  const goal = (asString(session, "goal") as Goal | null) ?? null;
  const digital = asString(session, "digital");
  const reading = asString(session, "reading");
  const condition = asString(session, "condition");

  const riasec = RIASEC_KEYS.map((key) => {
    const items = QUESTIONS.filter((q) => q.kind === "likert" && q.riasec === key);
    let sum = 0;
    let count = 0;
    for (const item of items) {
      const n = likert(session, item.id);
      if (n !== null) {
        sum += n;
        count += 1;
      }
    }
    const score = scaleTo100(sum, count);
    return { key, label: RIASEC_LABELS[key], score, band: band(score) };
  });

  const topInterests = [...riasec]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ key, label, score }) => ({ key, label, score }));

  const ranked = session.answers.values?.value;
  const values = Array.isArray(ranked)
    ? ranked.slice(0, 3).map((key, index) => ({
        key,
        label: VALUE_LABELS[key],
        rank: index + 1,
      }))
    : [];

  const sjt = SJT_KEYS.map((key) => {
    const items = QUESTIONS.filter((q) => q.kind === "sjt" && q.dimension === key);
    let sum = 0;
    let count = 0;
    for (const item of items) {
      const choice = asString(session, item.id);
      const option = item.kind === "sjt" ? item.options.find((o) => o.id === choice) : undefined;
      if (option) {
        sum += option.points;
        count += 1;
      }
    }
    const score = count === 0 ? 0 : Math.round((sum / (count * 2)) * 100);
    return { key, label: SJT_LABELS[key], score, band: band(score) };
  });

  const efficacy = likert(session, "efficacy");
  const motivation = likert(session, "motivation");
  const search = likert(session, "search");
  const stress = likert(session, "stress");
  const readinessParts = [efficacy, motivation, search, stress === null ? null : 6 - stress].filter(
    (n): n is number => n !== null,
  );
  const readinessScore =
    readinessParts.length === 0
      ? 0
      : scaleTo100(
          readinessParts.reduce((a, b) => a + b, 0),
          readinessParts.length,
        );
  const readinessBand = band(readinessScore);
  const readiness =
    readinessBand === "aşağı"
      ? {
          score: readinessScore,
          band: readinessBand,
          label: "Əvvəlcə dəstək",
          note: "İş axtarışına başlamazdan əvvəl motivasiya, məlumat və ya maneə barədə məsləhətçi ilə danışmaq faydalıdır.",
        }
      : readinessBand === "orta"
        ? {
            score: readinessScore,
            band: readinessBand,
            label: "Hazırlıq davam edir",
            note: "Bəzi addımlar aydındır, bəziləri üçün qısa dəstək kifayət edə bilər.",
          }
        : {
            score: readinessScore,
            band: readinessBand,
            label: "Addım atmağa hazır",
            note: "İş axtarışı üçün növbəti konkret addımı seçmək olar.",
          };

  const topKeys = new Set(topInterests.map((item) => item.key));
  const valueKeys = new Set(values.map((item) => item.key));
  const directions = DIRECTIONS.map((direction) => {
    const interestHits = direction.riasec.filter((key) => topKeys.has(key)).length;
    const valueHits = direction.values.filter((key) => valueKeys.has(key)).length;
    const goalHit = goal && direction.goals.includes(goal) ? 1 : 0;
    const score = interestHits * 3 + valueHits * 2 + goalHit;
    const whyParts = [
      interestHits > 0
        ? `üstün maraqlarınızla (${direction.riasec
            .filter((key) => topKeys.has(key))
            .map((key) => RIASEC_LABELS[key])
            .join(", ")}) uyğun gəlir`
        : null,
      valueHits > 0
        ? `seçdiyiniz iş dəyərləri ilə (${direction.values
            .filter((key) => valueKeys.has(key))
            .map((key) => VALUE_LABELS[key])
            .join(", ")}) kəsişir`
        : null,
      goalHit ? "bildirdiyiniz məqsədə yaxındır" : null,
    ].filter(Boolean);
    return {
      title: direction.title,
      why: whyParts.join("; ") || "profilinizlə qismən kəsişir",
      nextStep: direction.nextStep,
      score,
    };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ title, why, nextStep }) => ({ title, why, nextStep }));

  const flags: ProfileResult["flags"] = [];
  const attention = asString(session, "attention");
  if (attention && attention !== "3") {
    flags.push({
      id: "attention",
      label: "Diqqət yoxlaması",
      detail: "Diqqət sualında gözlənilən cavab seçilməyib. Nəticəni söhbətdə birlikdə yoxlamaq lazımdır.",
    });
  }

  const likertAnswers = QUESTIONS.filter((q) => q.kind === "likert")
    .map((q) => asString(session, q.id))
    .filter((v): v is string => Boolean(v));
  if (likertAnswers.length >= 8) {
    const counts = new Map<string, number>();
    for (const value of likertAnswers) counts.set(value, (counts.get(value) ?? 0) + 1);
    const top = Math.max(...counts.values());
    if (top / likertAnswers.length >= 0.85) {
      flags.push({
        id: "straight",
        label: "Eyni cavab xətti",
        detail: "Likert suallarının 85%-dən çoxunda eyni variant seçilib. Bu, tələsik cavab ola bilər.",
      });
    }
  }

  const times = Object.values(session.answers)
    .map((answer) => answer.ms)
    .filter((ms) => ms > 0)
    .sort((a, b) => a - b);
  if (times.length >= 8) {
    const mid = times[Math.floor(times.length / 2)];
    if (mid < 1500) {
      flags.push({
        id: "speed",
        label: "Sürətli cavab",
        detail: "Cavabların yarısından çoxu 1,5 saniyədən tez verilib. Nəticəni tələsik doldurma kimi oxumaq olar.",
      });
    }
  }

  const enterprise = likert(session, "enterprise");
  const barrier = asString(session, "barrier");
  const signals: string[] = [];
  if (topInterests[0]) {
    signals.push(
      `Ən yüksək maraq: ${topInterests.map((item) => `${item.label} (${item.score})`).join(", ")}.`,
    );
  }
  if (values.length) {
    signals.push(`İş dəyərləri sırası: ${values.map((item) => item.label).join(" → ")}.`);
  }
  signals.push(`İş axtarışına hazırlıq: ${readiness.label}.`);
  if (digital === "low") signals.push("Rəqəmsal xidmət üçün kömək lazım ola bilər.");
  if (reading === "hard") signals.push("Yazılı təlimat əvəzinə şifahi və ya şəkilli izah daha uyğundur.");
  if (enterprise !== null && enterprise >= 4) signals.push("Özünüməşğulluq marağı yüksəkdir.");
  if (goal === "self") signals.push("Məqsəd öz işini qurmaqdır.");

  const interview: string[] = [
    "Bu nəticədə sizi ən çox nə təəccübləndirdi?",
    "Seçdiyiniz üç iş dəyərindən hansı bu gün real iş şəraitində ödənilmir?",
  ];
  if (readinessBand === "aşağı") {
    interview.push("İş axtarışına başlamağa nə mane olur və bu həftə hansı kiçik addım mümkündür?");
  }
  if (barrier && barrier !== "none") {
    interview.push("Bildirdiyiniz maneəni azaltmaq üçün hansı dəstək realdır?");
  }
  const lowestSjt = [...sjt].sort((a, b) => a.score - b.score)[0];
  if (lowestSjt) {
    interview.push(
      `${lowestSjt.label} situasiyasında seçdiyiniz cavabı real işdə necə tətbiq edərdiniz?`,
    );
  }
  if (flags.length) {
    interview.push("Bəzi cavablar tələsik görünür. Bir neçə sualı birlikdə yenidən nəzərdən keçirək?");
  }

  const measures: string[] = [];
  if (readinessBand === "aşağı") measures.push("Motivasiya və iş axtarışı dəstəyi");
  if (digital === "low") measures.push("Rəqəmsal xidmətdən istifadə üçün kömək");
  if (barrier === "skill") measures.push("Qısa peşə və ya bacarıq təlimi");
  if (barrier === "docs") measures.push("CV və müsahibə hazırlığı");
  if (barrier === "care") measures.push("İş saatı və sosial dəstək barədə fərdi plan");
  if (goal === "self" || (enterprise !== null && enterprise >= 4)) {
    measures.push("Özünüməşğulluq məsləhəti");
  }
  if (measures.length === 0) measures.push("Məsləhətçi ilə vakansiya və növbəti addım görüşü");

  const digitalLabel =
    digital === "low"
      ? "Kömək lazımdır"
      : digital === "mid"
        ? "Qismən müstəqil"
        : digital === "high"
          ? "Müstəqil"
          : "Cavab yoxdur";

  const conditionLabel =
    QUESTIONS.find((q) => q.id === "condition" && q.kind === "single")?.kind === "single"
      ? QUESTIONS.find((q) => q.id === "condition")!.kind === "single"
        ? (
            QUESTIONS.find((q) => q.id === "condition") as Extract<
              (typeof QUESTIONS)[number],
              { kind: "single" }
            >
          ).options.find((option) => option.id === condition)?.label ?? "Cavab yoxdur"
        : "Cavab yoxdur"
      : "Cavab yoxdur";

  return {
    goal,
    goalLabel: goal ? GOAL_LABELS[goal] : "Cavab yoxdur",
    digital,
    digitalLabel,
    reading,
    condition,
    conditionLabel,
    riasec,
    topInterests,
    values,
    sjt,
    readiness,
    directions,
    flags,
    counselor: { signals, interview, measures },
    answered: Object.keys(session.answers).length,
    total: TOTAL_QUESTIONS,
  };
}
