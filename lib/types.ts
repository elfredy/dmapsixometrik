export type LayerId = 1 | 2 | 3 | 4;

export type Riasec = "R" | "I" | "A" | "S" | "E" | "C";

export type WorkValue =
  | "achievement"
  | "independence"
  | "recognition"
  | "relationships"
  | "support"
  | "workingConditions";

export type SjtDimension = "uygunlasma" | "qerar" | "stress" | "musteri";

export type Goal = "first" | "change" | "return" | "self";

export type Option = {
  id: string;
  label: string;
};

export type Question =
  | {
      id: string;
      layer: LayerId;
      kind: "single";
      prompt: string;
      help?: string;
      options: Option[];
    }
  | {
      id: string;
      layer: LayerId;
      kind: "likert";
      prompt: string;
      scale: "interest" | "agreement";
      riasec?: Riasec;
      readiness?: "efficacy" | "motivation" | "search" | "stress";
    }
  | {
      id: string;
      layer: LayerId;
      kind: "rank";
      prompt: string;
      help?: string;
      options: { id: WorkValue; label: string; hint: string }[];
    }
  | {
      id: string;
      layer: LayerId;
      kind: "sjt";
      dimension: SjtDimension;
      scenario: string;
      prompt: string;
      options: { id: string; label: string; points: 0 | 1 | 2 }[];
    }
  | {
      id: string;
      layer: LayerId;
      kind: "attention";
      prompt: string;
      options: Option[];
      correctId: string;
    };

export type AnswerValue = string | WorkValue[];

export type AnswerRecord = {
  value: AnswerValue;
  ms: number;
  at: number;
};

export type SessionStatus = "active" | "completed";

export type Session = {
  id: string;
  code: string;
  createdAt: number;
  updatedAt: number;
  startedAt: number;
  completedAt: number | null;
  status: SessionStatus;
  currentIndex: number;
  answers: Record<string, AnswerRecord>;
};

export type Band = "aşağı" | "orta" | "yuxarı";

export type ProfileResult = {
  goal: Goal | null;
  goalLabel: string;
  digital: string | null;
  digitalLabel: string;
  reading: string | null;
  condition: string | null;
  conditionLabel: string;
  riasec: { key: Riasec; label: string; score: number; band: Band }[];
  topInterests: { key: Riasec; label: string; score: number }[];
  values: { key: WorkValue; label: string; rank: number }[];
  sjt: { key: SjtDimension; label: string; score: number; band: Band }[];
  readiness: {
    score: number;
    band: Band;
    label: string;
    note: string;
  };
  directions: {
    title: string;
    why: string;
    nextStep: string;
  }[];
  flags: { id: string; label: string; detail: string }[];
  counselor: {
    signals: string[];
    interview: string[];
    measures: string[];
  };
  answered: number;
  total: number;
};
