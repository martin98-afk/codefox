import { parseFileLineRange } from "@pi-desktop/shared";
import type { ComposerDraftSnapshot } from "./composer-smart-stop";

/**
 * Shared composer input history (ArrowUp recall).
 *
 * One localStorage key holds the latest accepted submissions across every
 * conversation, newest first, so a fresh conversation or the empty home
 * composer can still recall what was typed before. Each entry keeps the text
 * and the file references of one accepted submission. Storage is best-effort:
 * a missing, blocked, or corrupted store yields an empty history and never
 * breaks sending.
 */
export type ComposerHistoryEntry = {
  text: string;
  fileReferences: ComposerDraftSnapshot["fileReferences"];
};

type HistoryReference = ComposerHistoryEntry["fileReferences"][number];

const KEY = "pi.desktop.composerInputHistory";
/** Entries kept in the shared history. */
export const COMPOSER_INPUT_HISTORY_MAX = 50;

function historyStorage(): Storage | null {
  try {
    return typeof globalThis !== "undefined" && "localStorage" in globalThis
      ? globalThis.localStorage
      : null;
  } catch {
    return null;
  }
}

function readReference(value: unknown): HistoryReference | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.path !== "string" || !row.path || typeof row.name !== "string") return null;
  const kind = row.kind === "image" || row.kind === "file" || row.kind === "directory" || row.kind === "skill" || row.kind === "context"
    ? row.kind : undefined;
  const lineRange = parseFileLineRange(row.lineRange);
  const context = row.context && typeof row.context === "object" && !Array.isArray(row.context)
    ? row.context as { title?: unknown; text?: unknown }
    : null;
  return {
    path: row.path,
    name: row.name,
    kind,
    ...(typeof row.size === "number" && Number.isSafeInteger(row.size) && row.size >= 0 ? { size: row.size } : {}),
    ...(typeof row.localReference === "string" ? { localReference: row.localReference } : {}),
    ...(lineRange ? { lineRange } : {}),
    ...(typeof row.mimeType === "string" && row.mimeType ? { mimeType: row.mimeType } : {}),
    ...(typeof row.token === "string" && row.token ? { token: row.token } : {}),
    ...(typeof context?.title === "string" && typeof context.text === "string"
      ? { context: { title: context.title, text: context.text } }
      : {}),
  };
}

function readEntry(value: unknown): ComposerHistoryEntry | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.text !== "string" || !Array.isArray(row.fileReferences)) return null;
  const fileReferences: HistoryReference[] = [];
  for (const reference of row.fileReferences) {
    const parsed = readReference(reference);
    if (!parsed) return null;
    fileReferences.push(parsed);
  }
  if (!row.text.trim() && fileReferences.length === 0) return null;
  return { text: row.text, fileReferences };
}

function readEntryList(values: readonly unknown[]): ComposerHistoryEntry[] {
  const entries: ComposerHistoryEntry[] = [];
  for (const value of values) {
    const entry = readEntry(value);
    if (entry) entries.push(entry);
    if (entries.length >= COMPOSER_INPUT_HISTORY_MAX) break;
  }
  return entries;
}

/** Tolerant read: malformed entries and rows are dropped, not fatal. */
function readEntries(): ComposerHistoryEntry[] {
  const storage = historyStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return [];
    const record = parsed as { entries?: unknown; sessions?: unknown };
    if (Array.isArray(record.entries)) return readEntryList(record.entries);
    // Legacy per-conversation buckets: merge newest-used bucket first so an
    // existing history survives the switch to one shared list.
    if (Array.isArray(record.sessions)) {
      const merged: unknown[] = [];
      for (const value of record.sessions) {
        if (!value || typeof value !== "object") continue;
        const row = value as Record<string, unknown>;
        if (typeof row.sessionId !== "string" || !row.sessionId) continue;
        if (!Array.isArray(row.entries)) continue;
        merged.push(...row.entries);
        if (merged.length >= COMPOSER_INPUT_HISTORY_MAX) break;
      }
      return readEntryList(merged);
    }
    return [];
  } catch {
    return [];
  }
}

function writeEntries(entries: readonly ComposerHistoryEntry[]): void {
  const storage = historyStorage();
  if (!storage) return;
  try {
    storage.setItem(KEY, JSON.stringify({ entries }));
  } catch {
    // History is best-effort; a full or blocked storage must not break sending.
  }
}

/** Accepted prompts across all conversations, newest first. */
export function loadComposerInputHistory(): ComposerHistoryEntry[] {
  return readEntries();
}

function sameContent(left: ComposerHistoryEntry, right: ComposerHistoryEntry): boolean {
  return (
    left.text === right.text &&
    left.fileReferences.length === right.fileReferences.length &&
    left.fileReferences.every(
      (reference, index) => reference.path === right.fileReferences[index]?.path,
    )
  );
}

/** Prepend one accepted submission; consecutive duplicates collapse. */
export function rememberComposerInput(snapshot: ComposerDraftSnapshot): void {
  if (!snapshot.text.trim() && snapshot.fileReferences.length === 0) return;
  const entry: ComposerHistoryEntry = {
    text: snapshot.text,
    fileReferences: snapshot.fileReferences.map((reference) => ({ ...reference })),
  };
  const entries = readEntries();
  if (entries[0] && sameContent(entries[0], entry)) return;
  writeEntries([entry, ...entries].slice(0, COMPOSER_INPUT_HISTORY_MAX));
}
