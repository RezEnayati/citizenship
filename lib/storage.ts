// localStorage abstraction for attempts, quiz sessions, and user prefs.
// All API surfaces are safe on the server (no-op when window is undefined).

import type { TestVersion } from "@/data/questions";

const NS = "citizenshipApp";
const K = {
  prefs: `${NS}:prefs`,
  attempts: `${NS}:attempts`,
  sessions: `${NS}:sessions`,
} as const;

export type StudyMode = "flashcard" | "quiz" | "browse";

export type Attempt = {
  questionId: string;
  mode: StudyMode;
  wasCorrect: boolean;
  createdAt: number; // ms epoch
};

export type QuizSession = {
  id: string;
  testVersion: TestVersion;
  startedAt: number;
  finishedAt: number | null;
  score: number;
  totalAsked: number;
  passed: boolean;
};

export type Prefs = {
  testVersion: TestVersion;
};

const DEFAULT_PREFS: Prefs = { testVersion: "2025" };

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage may be unavailable (private mode, quota). Silent.
  }
}

// ---------- Prefs ----------

export function getPrefs(): Prefs {
  return { ...DEFAULT_PREFS, ...read<Partial<Prefs>>(K.prefs, {}) };
}

export function setPrefs(patch: Partial<Prefs>): Prefs {
  const next = { ...getPrefs(), ...patch };
  write(K.prefs, next);
  return next;
}

// ---------- Attempts ----------

export function getAttempts(): Attempt[] {
  return read<Attempt[]>(K.attempts, []);
}

export function recordAttempt(a: Omit<Attempt, "createdAt"> & { createdAt?: number }): void {
  const attempts = getAttempts();
  attempts.push({ createdAt: Date.now(), ...a });
  // Cap to most recent 5000 to keep storage bounded.
  const trimmed = attempts.length > 5000 ? attempts.slice(-5000) : attempts;
  write(K.attempts, trimmed);
}

// ---------- Quiz sessions ----------

export function getSessions(): QuizSession[] {
  return read<QuizSession[]>(K.sessions, []);
}

export function saveSession(session: QuizSession): void {
  const sessions = getSessions();
  const idx = sessions.findIndex((s) => s.id === session.id);
  if (idx >= 0) sessions[idx] = session;
  else sessions.push(session);
  write(K.sessions, sessions);
}

// ---------- Derived: mastery ----------

/** A question is mastered if all of its last `window` attempts were correct. */
export function masteryOf(
  questionId: string,
  attempts: Attempt[] = getAttempts(),
  window: number = 3,
): "unseen" | "learning" | "mastered" {
  const own = attempts
    .filter((a) => a.questionId === questionId)
    .sort((a, b) => a.createdAt - b.createdAt);
  if (own.length === 0) return "unseen";
  const last = own.slice(-window);
  if (last.length >= window && last.every((a) => a.wasCorrect)) return "mastered";
  return "learning";
}

export function clearAll(): void {
  if (typeof window === "undefined") return;
  for (const key of Object.values(K)) window.localStorage.removeItem(key);
}
