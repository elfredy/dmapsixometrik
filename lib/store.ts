import { QUESTIONS, TOTAL_QUESTIONS } from "./content";
import type { AnswerValue, Session } from "./types";

type Listener = () => void;

type Store = {
  sessions: Map<string, Session>;
  byCode: Map<string, string>;
  listeners: Map<string, Set<Listener>>;
};

const globalStore = globalThis as typeof globalThis & { __dmaStore?: Store };

function store(): Store {
  if (!globalStore.__dmaStore) {
    globalStore.__dmaStore = {
      sessions: new Map(),
      byCode: new Map(),
      listeners: new Map(),
    };
  }
  return globalStore.__dmaStore;
}

function code(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let value = "";
  for (let i = 0; i < 6; i += 1) {
    value += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return value;
}

function emit(id: string) {
  const listeners = store().listeners.get(id);
  if (!listeners) return;
  for (const listener of listeners) listener();
}

export function createSession(): Session {
  const db = store();
  let sessionCode = code();
  while (db.byCode.has(sessionCode)) sessionCode = code();
  const now = Date.now();
  const session: Session = {
    id: crypto.randomUUID(),
    code: sessionCode,
    createdAt: now,
    updatedAt: now,
    startedAt: now,
    completedAt: null,
    status: "active",
    currentIndex: 0,
    answers: {},
  };
  db.sessions.set(session.id, session);
  db.byCode.set(session.code, session.id);
  return session;
}

export function getSession(id: string): Session | null {
  return store().sessions.get(id) ?? null;
}

export function getSessionByCode(raw: string): Session | null {
  const id = store().byCode.get(raw.trim().toUpperCase());
  return id ? getSession(id) : null;
}

export function listSessions(): Session[] {
  return [...store().sessions.values()].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 20);
}

export function subscribe(id: string, listener: Listener): () => void {
  const db = store();
  const set = db.listeners.get(id) ?? new Set<Listener>();
  set.add(listener);
  db.listeners.set(id, set);
  return () => {
    set.delete(listener);
    if (set.size === 0) db.listeners.delete(id);
  };
}

function validAnswer(questionId: string, value: AnswerValue): boolean {
  const question = QUESTIONS.find((item) => item.id === questionId);
  if (!question) return false;
  if (question.kind === "rank") {
    if (!Array.isArray(value) || value.length !== 3) return false;
    const allowed = new Set(question.options.map((option) => option.id));
    return value.every((item) => allowed.has(item)) && new Set(value).size === 3;
  }
  if (typeof value !== "string") return false;
  if (question.kind === "likert") return ["1", "2", "3", "4", "5"].includes(value);
  if (question.kind === "attention") return question.options.some((option) => option.id === value);
  return question.options.some((option) => option.id === value);
}

export function saveAnswer(
  id: string,
  questionId: string,
  value: AnswerValue,
  ms: number,
): Session | null {
  const session = getSession(id);
  if (!session || session.status === "completed") return session;
  if (!validAnswer(questionId, value)) return null;
  const index = QUESTIONS.findIndex((item) => item.id === questionId);
  session.answers[questionId] = {
    value,
    ms: Math.max(0, Math.min(ms, 10 * 60 * 1000)),
    at: Date.now(),
  };
  session.currentIndex = Math.min(TOTAL_QUESTIONS, Math.max(session.currentIndex, index + 1));
  session.updatedAt = Date.now();
  emit(id);
  return session;
}

export function completeSession(id: string): Session | null {
  const session = getSession(id);
  if (!session) return null;
  if (Object.keys(session.answers).length < TOTAL_QUESTIONS) return null;
  session.status = "completed";
  session.completedAt = Date.now();
  session.updatedAt = session.completedAt;
  session.currentIndex = TOTAL_QUESTIONS;
  emit(id);
  return session;
}
