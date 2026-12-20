/**
 * Work-panel start page preferences (order / hidden), ported from DriFox's
 * workbench start page. Kept per window in localStorage like other local
 * presentation preferences (`codefox.windowAlwaysOnTop`), never synced.
 */
export const WORK_PANEL_START_PREFS_KEY = "codefox.workPanelStartPage";

export type WorkPanelStartPrefs = {
  order: string[];
  hidden: string[];
};

const EMPTY_PREFS: WorkPanelStartPrefs = { order: [], hidden: [] };

function storage(): Pick<Storage, "getItem" | "setItem" | "removeItem"> | null {
  try {
    return typeof globalThis !== "undefined" && "localStorage" in globalThis
      ? globalThis.localStorage
      : null;
  } catch {
    return null;
  }
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function loadWorkPanelStartPrefs(): WorkPanelStartPrefs {
  const raw = storage()?.getItem(WORK_PANEL_START_PREFS_KEY);
  if (!raw) return EMPTY_PREFS;
  try {
    const parsed = JSON.parse(raw) as Partial<WorkPanelStartPrefs> | null;
    return {
      order: strings(parsed?.order),
      hidden: strings(parsed?.hidden),
    };
  } catch {
    return EMPTY_PREFS;
  }
}

export function saveWorkPanelStartPrefs(prefs: WorkPanelStartPrefs): void {
  try {
    storage()?.setItem(
      WORK_PANEL_START_PREFS_KEY,
      JSON.stringify({ order: strings(prefs.order), hidden: strings(prefs.hidden) }),
    );
  } catch {
    // A blocked or full storage must not break the panel.
  }
}

export function clearWorkPanelStartPrefs(): void {
  try {
    storage()?.removeItem(WORK_PANEL_START_PREFS_KEY);
  } catch {
    // ignore
  }
}

/**
 * Order available entries: saved order first (for entries that still exist),
 * unknown/new entries appended in their original order. Same contract as
 * DriFox's `_start_page_entries`.
 */
export function orderWorkPanelStartEntries<T extends { key: string }>(
  entries: readonly T[],
  order: readonly string[],
): T[] {
  const byKey = new Map(entries.map((entry) => [entry.key, entry] as const));
  const seen = new Set<string>();
  const out: T[] = [];
  for (const key of order) {
    const entry = byKey.get(key);
    if (entry && !seen.has(key)) {
      seen.add(key);
      out.push(entry);
    }
  }
  for (const entry of entries) {
    if (!seen.has(entry.key)) {
      seen.add(entry.key);
      out.push(entry);
    }
  }
  return out;
}

/** Move `key` to `insertIndex` within the list with `key` removed. */
export function moveWorkPanelStartEntry(
  entries: readonly { key: string }[],
  key: string,
  insertIndex: number,
): string[] {
  const rest = entries.filter((entry) => entry.key !== key);
  const index = Math.max(0, Math.min(insertIndex, rest.length));
  return [
    ...rest.slice(0, index).map((entry) => entry.key),
    key,
    ...rest.slice(index).map((entry) => entry.key),
  ];
}
