import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { IconEye, IconEyeOff, IconGlobe, IconGripVertical, IconSearch, IconSliders, type IconProps } from "../icons";
import {
  clearWorkPanelStartPrefs,
  loadWorkPanelStartPrefs,
  moveWorkPanelStartEntry,
  orderWorkPanelStartEntries,
  saveWorkPanelStartPrefs,
  type WorkPanelStartPrefs,
} from "../../lib/work-panel-start-page";

export type WorkPanelStartEntry = {
  /** Stable key used for persisted order/hidden state. */
  key: string;
  title: string;
  icon: ComponentType<IconProps> | null;
  initial?: string;
  onOpen: () => void;
};

type DragState = {
  key: string;
  pointerId: number;
  startY: number;
  originTop: number;
  left: number;
  width: number;
  height: number;
};

function entryInitial(entry: WorkPanelStartEntry) {
  return entry.initial ?? ([...entry.title.trim()][0]?.toUpperCase() || "?");
}

function EntryIcon({ entry, size }: { entry: WorkPanelStartEntry; size: number }) {
  if (entry.icon) {
    const Icon = entry.icon;
    return <Icon size={size} />;
  }
  return <span className="wp-start-first-char">{entryInitial(entry)}</span>;
}

/**
 * Work-panel start page, ported from DriFox's `WorkbenchStartPage`:
 * search (plugins + web), plugin card grid, and a manage view with drag
 * reordering and per-entry visibility. Preferences live in localStorage.
 */
export function WorkPanelStartPage({
  entries,
  onWebSearch,
}: {
  entries: WorkPanelStartEntry[];
  onWebSearch: (query: string) => void;
}) {
  const { t } = useTranslation();
  const [prefs, setPrefs] = useState<WorkPanelStartPrefs>(() => loadWorkPanelStartPrefs());
  const [managing, setManaging] = useState(false);
  const [query, setQuery] = useState("");
  const [popOpen, setPopOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const hidden = useMemo(() => new Set(prefs.hidden), [prefs.hidden]);
  const ordered = useMemo(
    () => orderWorkPanelStartEntries(entries, prefs.order),
    [entries, prefs.order],
  );
  const visible = useMemo(
    () => ordered.filter((entry) => !hidden.has(entry.key)),
    [ordered, hidden],
  );
  const orderedRef = useRef(ordered);
  orderedRef.current = ordered;

  const commitPrefs = useCallback(
    (updater: (previous: WorkPanelStartPrefs) => WorkPanelStartPrefs) => {
      setPrefs((previous) => {
        const next = updater(previous);
        saveWorkPanelStartPrefs(next);
        return next;
      });
    },
    [],
  );

  const trimmedQuery = query.trim();
  const hits = useMemo(() => {
    const needle = trimmedQuery.toLowerCase();
    if (!needle) return [];
    return visible.filter((entry) => entry.title.toLowerCase().includes(needle));
  }, [visible, trimmedQuery]);

  const closeSearch = useCallback(() => {
    setQuery("");
    setSelected(0);
    setPopOpen(false);
  }, []);

  const pick = useCallback(
    (index: number) => {
      if (index < hits.length) {
        const open = hits[index]?.onOpen;
        closeSearch();
        open?.();
        return;
      }
      const webQuery = trimmedQuery;
      closeSearch();
      if (webQuery) onWebSearch(webQuery);
    },
    [closeSearch, hits, onWebSearch, trimmedQuery],
  );

  // Outside click closes the search popup but keeps the typed text (DriFox).
  useEffect(() => {
    if (!popOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (searchWrapRef.current?.contains(event.target as Node)) return;
      setPopOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [popOpen]);

  const onSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    const total = hits.length + 1;
    if (event.key === "Escape") {
      event.preventDefault();
      closeSearch();
      return;
    }
    if (!trimmedQuery) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((current) => (current + 1) % total);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((current) => (current - 1 + total) % total);
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(selected);
    }
  };

  const onRootKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  };

  const openManager = () => {
    closeSearch();
    setManaging(true);
  };

  const toggleHidden = (key: string) => {
    commitPrefs((previous) => {
      const nextHidden = previous.hidden.includes(key)
        ? previous.hidden.filter((item) => item !== key)
        : [...previous.hidden, key];
      return {
        order: orderedRef.current.map((entry) => entry.key),
        hidden: nextHidden,
      };
    });
  };

  const resetPrefs = () => {
    clearWorkPanelStartPrefs();
    setPrefs({ order: [], hidden: [] });
  };

  // ── drag reorder (pointer events + placeholder + floating row) ──

  const dragStateRef = useRef<DragState | null>(null);
  const dropIndexRef = useRef(0);
  const [dragKey, setDragKey] = useState<string | null>(null);
  const [dragTop, setDragTop] = useState(0);
  const [dropIndex, setDropIndex] = useState(0);

  const finishDrag = useCallback(() => {
    const drag = dragStateRef.current;
    if (!drag) return;
    dragStateRef.current = null;
    setDragKey(null);
    const current = orderedRef.current;
    const nextOrder = moveWorkPanelStartEntry(current, drag.key, dropIndexRef.current);
    const unchanged =
      nextOrder.length === current.length &&
      nextOrder.every((key, index) => key === current[index]?.key);
    if (!unchanged) {
      commitPrefs((previous) => ({ order: nextOrder, hidden: previous.hidden }));
    }
  }, [commitPrefs]);

  const beginDrag = (event: ReactPointerEvent<HTMLElement>, key: string) => {
    if (event.button !== 0 || dragStateRef.current) return;
    if ((event.target as Element).closest("[data-start-eye]")) return;
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    dragStateRef.current = {
      key,
      pointerId: event.pointerId,
      startY: event.clientY,
      originTop: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    };
    const index = orderedRef.current.findIndex((entry) => entry.key === key);
    dropIndexRef.current = Math.max(0, Math.min(index, orderedRef.current.length - 1));
    setDropIndex(dropIndexRef.current);
    setDragTop(rect.top);
    setDragKey(key);
  };

  useEffect(() => {
    if (!dragKey) return;
    const onMove = (event: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;
      setDragTop(drag.originTop + event.clientY - drag.startY);
      const list = listRef.current;
      if (!list) return;
      const restKeys = orderedRef.current
        .filter((entry) => entry.key !== drag.key)
        .map((entry) => entry.key);
      const rows = [...list.querySelectorAll<HTMLElement>("[data-start-row]")].filter(
        (row) => row.dataset.startRow !== drag.key,
      );
      let next = restKeys.length;
      for (let index = 0; index < restKeys.length; index += 1) {
        const row = rows.find((candidate) => candidate.dataset.startRow === restKeys[index]);
        if (!row) continue;
        const rect = row.getBoundingClientRect();
        if (event.clientY < rect.top + rect.height / 2) {
          next = index;
          break;
        }
      }
      if (next !== dropIndexRef.current) {
        dropIndexRef.current = next;
        setDropIndex(next);
      }
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== dragStateRef.current?.pointerId) return;
      finishDrag();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragKey, finishDrag]);

  const dragEntry = dragKey
    ? ordered.find((entry) => entry.key === dragKey) ?? null
    : null;
  const dragState = dragKey ? dragStateRef.current : null;

  const renderManagerRow = (entry: WorkPanelStartEntry, dragging: boolean, style?: CSSProperties) => {
    const isHidden = hidden.has(entry.key);
    const content = (
      <>
        <span className="wp-start-grip" aria-hidden>
          <IconGripVertical size={14} />
        </span>
        <span className="wp-start-mpic" aria-hidden>
          <EntryIcon entry={entry} size={15} />
        </span>
        <span className="wp-start-mname">{entry.title}</span>
        {dragging ? null : (
          <button
            type="button"
            className="wp-start-eye"
            data-start-eye={entry.key}
            aria-label={isHidden ? t("panel.start.show") : t("panel.start.hide")}
            aria-pressed={isHidden}
            title={isHidden ? t("panel.start.show") : t("panel.start.hide")}
            onClick={(event) => {
              event.stopPropagation();
              toggleHidden(entry.key);
            }}
          >
            {isHidden ? <IconEyeOff size={15} /> : <IconEye size={15} />}
          </button>
        )}
      </>
    );
    if (dragging) {
      return createPortal(
        <div
          className="wp-start-mrow is-dragging"
          data-start-drag="true"
          style={{
            ...style,
            position: "fixed",
            zIndex: 90,
            pointerEvents: "none",
          }}
        >
          {content}
        </div>,
        document.body,
      );
    }
    return (
      <div
        key={entry.key}
        className={`wp-start-mrow${isHidden ? " is-off" : ""}`}
        data-start-row={entry.key}
        onPointerDown={(event) => beginDrag(event, entry.key)}
      >
        {content}
      </div>
    );
  };

  const managerItems: Array<{ placeholder: true; id: string } | { placeholder: false; entry: WorkPanelStartEntry }> = [];
  if (dragKey) {
    const rest = ordered.filter((entry) => entry.key !== dragKey);
    rest.slice(0, dropIndex).forEach((entry) => managerItems.push({ placeholder: false, entry }));
    managerItems.push({ placeholder: true, id: `placeholder:${dragKey}` });
    rest.slice(dropIndex).forEach((entry) => managerItems.push({ placeholder: false, entry }));
  }

  return (
    <div
      className={`wp-start${managing ? " is-managing" : ""}`}
      data-testid="work-panel-start-page"
      onKeyDown={onRootKeyDown}
    >
      {!managing ? (
        <div className="wp-start-view">
          <div className="wp-start-content">
            <div className="wp-start-search-wrap" ref={searchWrapRef}>
              <div className="wp-start-search-box">
                <span className="wp-start-search-icon" aria-hidden>
                  <IconSearch size={16} />
                </span>
                <input
                  ref={inputRef}
                  id="wp-start-query"
                  className="wp-start-search-input"
                  type="text"
                  value={query}
                  placeholder={t("panel.start.searchPlaceholder")}
                  autoComplete="off"
                  spellCheck={false}
                  aria-label={t("panel.start.searchPlaceholder")}
                  onFocus={() => {
                    if (query.trim()) setPopOpen(true);
                  }}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSelected(0);
                    setPopOpen(Boolean(event.target.value.trim()));
                  }}
                  onKeyDown={onSearchKeyDown}
                />
                <span className="wp-start-kbd" aria-hidden>
                  Ctrl K
                </span>
              </div>
              {popOpen && trimmedQuery ? (
                <div className="wp-start-pop" role="listbox" aria-label={t("panel.start.searchPlaceholder")}>
                  {hits.length ? (
                    <>
                      <div className="wp-start-pop-label">{t("panel.start.pluginsTitle")}</div>
                      {hits.map((entry, index) => (
                        <button
                          key={entry.key}
                          type="button"
                          role="option"
                          aria-selected={selected === index}
                          className={`wp-start-pop-item${selected === index ? " is-selected" : ""}`}
                          onMouseDown={(event) => {
                            event.preventDefault();
                            pick(index);
                          }}
                        >
                          <span className="wp-start-pop-ic" aria-hidden>
                            <EntryIcon entry={entry} size={15} />
                          </span>
                          <span>{entry.title}</span>
                        </button>
                      ))}
                      <div className="wp-start-pop-divider" aria-hidden />
                    </>
                  ) : null}
                  <div className="wp-start-pop-label">{t("panel.start.popWeb")}</div>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected === hits.length}
                    className={`wp-start-pop-item${selected === hits.length ? " is-selected" : ""}`}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      pick(hits.length);
                    }}
                  >
                    <span className="wp-start-pop-ic" aria-hidden>
                      <IconGlobe size={15} />
                    </span>
                    <span>{t("panel.start.webSearch", { query: trimmedQuery })}</span>
                  </button>
                  <div className="wp-start-pop-foot">{t("panel.start.popFoot")}</div>
                </div>
              ) : null}
            </div>
            <div className="wp-start-sec-head">
              <span className="wp-start-sec-title">{t("panel.start.pluginsTitle")}</span>
              <button type="button" className="wp-start-ghost-btn" onClick={openManager}>
                <IconSliders size={13} aria-hidden />
                <span>{t("panel.start.manage")}</span>
              </button>
            </div>
            <div className="wp-start-grid">
              {visible.map((entry) => (
                <button
                  key={entry.key}
                  type="button"
                  className="wp-start-card"
                  data-start-entry={entry.key}
                  title={t("panel.start.openTitle", { title: entry.title })}
                  onClick={entry.onOpen}
                >
                  <span className="wp-start-card-icon" aria-hidden>
                    <EntryIcon entry={entry} size={19} />
                  </span>
                  <span className="wp-start-card-name">{entry.title}</span>
                </button>
              ))}
            </div>
            {visible.length === 0 ? (
              <div className="wp-start-empty">{t("panel.start.empty")}</div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="wp-start-manager">
          <div className="wp-start-mgr-head">
            <span className="wp-start-mgr-title">{t("panel.start.manageTitle")}</span>
            <button type="button" className="wp-start-done-btn" onClick={() => setManaging(false)}>
              {t("panel.start.done")}
            </button>
          </div>
          <div className="wp-start-mgr-hint">{t("panel.start.manageHint")}</div>
          <ul className="wp-start-mgr-list" ref={listRef}>
            {dragKey
              ? managerItems.map((item) =>
                  item.placeholder ? (
                    <li
                      key={item.id}
                      className="wp-start-placeholder"
                      style={{ height: dragState?.height ?? 40 }}
                    />
                  ) : (
                    <li key={item.entry.key}>{renderManagerRow(item.entry, false)}</li>
                  ),
                )
              : ordered.map((entry) => (
                  <li key={entry.key}>{renderManagerRow(entry, false)}</li>
                ))}
          </ul>
          {dragEntry && dragState ? (
            renderManagerRow(dragEntry, true, {
              left: dragState.left,
              top: dragTop,
              width: dragState.width,
              height: dragState.height,
            })
          ) : null}
          <div className="wp-start-mgr-foot">
            <button type="button" className="wp-start-link-btn" onClick={resetPrefs}>
              {t("panel.start.reset")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
