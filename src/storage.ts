// All data lives locally in this browser. No accounts, no server, no sync.
// The log maps a local calendar date (YYYY-MM-DD) to that day's answer.

export type Answer = "yes" | "no";
export type AnswerLog = Record<string, Answer>;

const STORAGE_KEY = "eternal-recurrence:answers";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** The device's *local* calendar date as YYYY-MM-DD (not UTC). */
export function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function loadLog(): AnswerLog {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : {};
  } catch {
    // Corrupt or unavailable storage — start clean rather than crash.
    return {};
  }
}

function saveLog(log: AnswerLog): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
}

/** Record or change *today's* answer. Only the current local date is writable. */
export function setToday(answer: Answer): AnswerLog {
  const log = loadLog();
  log[todayKey()] = answer;
  saveLog(log);
  return log;
}

export function getToday(log: AnswerLog): Answer | undefined {
  return log[todayKey()];
}

/** Keep only well-formed YYYY-MM-DD -> "yes"|"no" pairs. */
function sanitize(value: unknown): AnswerLog {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const out: AnswerLog = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (DATE_RE.test(k) && (v === "yes" || v === "no")) out[k] = v;
  }
  return out;
}

// --- simple count (the only "stat"; no streaks) ---

export interface Counts {
  yes: number;
  total: number;
}

export function counts(log: AnswerLog): Counts {
  const values = Object.values(log);
  return {
    yes: values.filter((v) => v === "yes").length,
    total: values.length,
  };
}

// --- export / import (the only way to back up or move data) ---

export function exportLog(): { filename: string; json: string } {
  return {
    filename: `eternal-recurrence-backup-${todayKey()}.json`,
    json: JSON.stringify(loadLog(), null, 2),
  };
}

export class ImportError extends Error {}

/**
 * Validate JSON text and replace the stored log with it.
 * Rejects malformed input without touching existing data.
 */
export function importLog(text: string): AnswerLog {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new ImportError("That file isn't valid JSON.");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new ImportError("That file isn't a valid Eternal Recurrence backup.");
  }
  // Reject if *any* entry is malformed, so we never silently drop data.
  for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
    if (!DATE_RE.test(k) || (v !== "yes" && v !== "no")) {
      throw new ImportError("That backup contains invalid entries.");
    }
  }
  const clean = sanitize(parsed);
  saveLog(clean);
  return clean;
}
