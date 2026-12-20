import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { api } from "../../lib/api";
import { ensureXterm, xtermGlobals, type XtermFitAddon, type XtermTerminal } from "../../lib/terminal-xterm";
import { useAppStore } from "../../stores/app-store";
import { IconCheck, IconChevronDown, IconClose, IconPlus } from "../icons";
import { cx, TooltipButton } from "../ui";

/**
 * Work-panel interactive terminal, modelled on DriFox's terminal plugin:
 * a slim header (shell selector, start directory, new/close terminal) over an
 * xterm.js surface backed by a real pty in Electron main.
 */

type StoredTerminal = { terminalId: string; serial: number };

type TabTerminalStore = {
  terminals: StoredTerminal[];
  activeTerminalId: string | null;
  seq: number;
  shellLabel: string | null;
};

// Kept outside React so switching work-panel tabs or sessions does not lose
// the shell list: the terminal surface unmounts, the pty and its ring stay.
const tabTerminalStores = new Map<string, TabTerminalStore>();

function newTerminalId(): string {
  return `term_${crypto.randomUUID()}`;
}

function tabStoreFor(tabId: string): TabTerminalStore {
  let store = tabTerminalStores.get(tabId);
  if (!store) {
    const terminalId = newTerminalId();
    store = {
      terminals: [{ terminalId, serial: 1 }],
      activeTerminalId: terminalId,
      seq: 1,
      shellLabel: null,
    };
    tabTerminalStores.set(tabId, store);
  }
  return store;
}

function directoryName(path: string): string {
  const parts = path.split(/[\\/]/).filter(Boolean);
  return parts[parts.length - 1] || path;
}

function resolveColor(token: string, fallback: string): string {
  try {
    const probe = document.createElement("span");
    probe.style.color = `var(${token})`;
    probe.style.display = "none";
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color || fallback;
  } catch {
    return fallback;
  }
}

function xtermTheme(): Record<string, string> {
  return {
    background: "rgba(0, 0, 0, 0)",
    foreground: resolveColor("--ds-text-primary", "#e6e6e6"),
    cursor: resolveColor("--ds-accent", "#e6e6e6"),
    cursorAccent: resolveColor("--ds-bg-dock", "#181818"),
    selectionBackground: resolveColor("--ds-bg-active", "rgba(255, 255, 255, 0.16)"),
  };
}

function TerminalPane({
  terminalId,
  cwd,
  active,
  onShellLabel,
}: {
  terminalId: string;
  cwd: string;
  active: boolean;
  onShellLabel: (label: string) => void;
}) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const termRef = useRef<XtermTerminal | null>(null);
  const fitRef = useRef<XtermFitAddon | null>(null);
  const fitNowRef = useRef<(() => void) | null>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const shellLabelRef = useRef(onShellLabel);
  shellLabelRef.current = onShellLabel;
  const [failed, setFailed] = useState(false);
  const tRef = useRef(t);
  tRef.current = t;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;
    let term: XtermTerminal | null = null;
    let fit: XtermFitAddon | null = null;
    let dataSubscription: (() => void) | null = null;
    let exitSubscription: (() => void) | null = null;
    let dataDisposable: { dispose(): void } | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let themeObserver: MutationObserver | null = null;
    let ready = false;
    let buffered: string[] = [];
    const lastSize = { cols: 0, rows: 0 };

    const fitNow = () => {
      if (disposed || !term || !fit) return;
      if (container.clientWidth <= 0 || container.clientHeight <= 0) return;
      try {
        fit.fit();
      } catch {
        return;
      }
      const cols = term.cols;
      const rows = term.rows;
      if (cols !== lastSize.cols || rows !== lastSize.rows) {
        lastSize.cols = cols;
        lastSize.rows = rows;
        if (ready) void api.terminalResize(terminalId, cols, rows).catch(() => undefined);
      }
    };
    fitNowRef.current = fitNow;

    resizeObserver = new ResizeObserver(() => fitNow());
    resizeObserver.observe(container);

    void (async () => {
      try {
        await ensureXterm();
      } catch {
        if (!disposed) setFailed(true);
        return;
      }
      if (disposed) return;
      const { Terminal, FitAddon } = xtermGlobals();
      const styles = getComputedStyle(document.documentElement);
      const fontFamily =
        styles.getPropertyValue("--font-mono").trim() ||
        'ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace';
      term = new Terminal({
        allowTransparency: true,
        cursorBlink: true,
        fontFamily,
        fontSize: 13,
        lineHeight: 1.2,
        scrollback: 10_000,
        theme: xtermTheme(),
      });
      termRef.current = term;
      fit = new FitAddon.FitAddon();
      fitRef.current = fit;
      term.loadAddon(fit);
      term.open(container);

      const writeChunk = (chunk: string) => {
        if (!term) return;
        if (ready) term.write(chunk);
        else buffered.push(chunk);
      };
      dataSubscription = api.onTerminalData((payload) => {
        if (payload.terminalId !== terminalId) return;
        writeChunk(payload.data);
      });
      exitSubscription = api.onTerminalExit((payload) => {
        if (payload.terminalId !== terminalId || !term) return;
        term.write(
          `\r\n\x1b[90m${tRef.current("panel.terminal.exited", {
            code: payload.exitCode ?? 0,
          })}\x1b[0m\r\n`,
        );
      });
      dataDisposable = term.onData((data) => {
        void api.terminalInput(terminalId, data).catch(() => undefined);
      });
      term.attachCustomKeyEventHandler((event) => {
        if (event.type !== "keydown") return true;
        const key = event.key.toLowerCase();
        const selection = term?.getSelection() ?? "";
        if (
          ((event.ctrlKey && event.shiftKey) || (event.metaKey && !event.shiftKey)) &&
          key === "c" &&
          selection
        ) {
          void navigator.clipboard?.writeText(selection).catch(() => undefined);
          term?.clearSelection();
          event.preventDefault();
          return false;
        }
        if (
          ((event.ctrlKey && event.shiftKey) || (event.metaKey && !event.shiftKey)) &&
          key === "v"
        ) {
          void navigator.clipboard
            ?.readText()
            .then((text) => {
              if (text) term?.paste?.(text);
            })
            .catch(() => undefined);
          event.preventDefault();
          return false;
        }
        return true;
      });
      themeObserver = new MutationObserver(() => {
        if (term && !disposed) term.options.theme = xtermTheme();
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme", "class", "style"],
      });

      try {
        const opened = await api.terminalOpen({
          terminalId,
          cwd: cwd || undefined,
          cols: term.cols,
          rows: term.rows,
        });
        if (disposed) return;
        shellLabelRef.current(opened.shellLabel);
        if (opened.replay) term.write(opened.replay);
        const pending = buffered;
        buffered = [];
        ready = true;
        for (const chunk of pending) term.write(chunk);
        lastSize.cols = opened.cols;
        lastSize.rows = opened.rows;
        fitNow();
        if (activeRef.current) term.focus();
      } catch {
        if (!disposed) {
          setFailed(true);
          term?.write(`\r\n\x1b[90m${tRef.current("panel.terminal.unavailable")}\x1b[0m\r\n`);
        }
      }
    })();

    return () => {
      disposed = true;
      fitNowRef.current = null;
      resizeObserver?.disconnect();
      themeObserver?.disconnect();
      dataSubscription?.();
      exitSubscription?.();
      dataDisposable?.dispose();
      termRef.current = null;
      fitRef.current = null;
      term?.dispose();
    };
  }, [terminalId, cwd]);

  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => {
      fitNowRef.current?.();
      termRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <div
      className={cx("terminal-pane", active && "is-active")}
      data-terminal-id={terminalId}
      data-failed={failed ? "true" : undefined}
    >
      <div ref={containerRef} className="terminal-xterm" />
    </div>
  );
}

export function TerminalTab({ tabId }: { tabId: string }) {
  const { t } = useTranslation();
  const cwd = useAppStore((state) => {
    const session = state.sessions.find((item) => item.id === state.activeSessionId);
    return session?.projectPath ?? state.workspace?.path ?? "";
  });
  const storeRef = useRef<TabTerminalStore | null>(null);
  if (!storeRef.current) storeRef.current = tabStoreFor(tabId);
  const store = storeRef.current;
  const [terminals, setTerminals] = useState<StoredTerminal[]>(store.terminals);
  const [activeId, setActiveId] = useState<string | null>(store.activeTerminalId);
  const [shellLabel, setShellLabel] = useState<string | null>(store.shellLabel);
  const [menuOpen, setMenuOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (selectorRef.current?.contains(event.target as Node)) return;
      setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [menuOpen]);

  const selectTerminal = useCallback(
    (terminalId: string) => {
      store.activeTerminalId = terminalId;
      setActiveId(terminalId);
      setMenuOpen(false);
    },
    [store],
  );

  const commit = useCallback(
    (nextTerminals: StoredTerminal[], nextActiveId: string | null) => {
      store.terminals = nextTerminals;
      store.activeTerminalId = nextActiveId;
      setTerminals(nextTerminals);
      setActiveId(nextActiveId);
    },
    [store],
  );

  const handleShellLabel = useCallback(
    (label: string) => {
      if (!label || store.shellLabel === label) return;
      store.shellLabel = label;
      setShellLabel(label);
    },
    [store],
  );

  const addTerminal = useCallback(() => {
    store.seq += 1;
    const terminalId = newTerminalId();
    const next = [...store.terminals, { terminalId, serial: store.seq }];
    commit(next, terminalId);
  }, [commit, store]);

  const closeTerminal = useCallback(
    (terminalId: string) => {
      void api.terminalClose(terminalId).catch(() => undefined);
      const index = store.terminals.findIndex((item) => item.terminalId === terminalId);
      const next = store.terminals.filter((item) => item.terminalId !== terminalId);
      let nextActive = store.activeTerminalId;
      if (store.activeTerminalId === terminalId) {
        nextActive = next[Math.min(index, next.length - 1)]?.terminalId ?? null;
      }
      commit(next, nextActive);
    },
    [commit, store],
  );

  // Tear down ptys only when the tab itself is gone; a tab/session switch
  // keeps the shells alive (the main process keeps their replay ring).
  useEffect(
    () => () => {
      const tabStore = tabTerminalStores.get(tabId);
      if (!tabStore) return;
      const state = useAppStore.getState();
      const tabExists =
        state.workPanelTabs.some((tab) => tab.id === tabId) ||
        Object.values(state.workPanelContexts ?? {}).some((context) =>
          context.tabs?.some((tab) => tab.id === tabId),
        );
      if (tabExists) {
        for (const terminal of tabStore.terminals) {
          void api.terminalDetach(terminal.terminalId).catch(() => undefined);
        }
        return;
      }
      for (const terminal of tabStore.terminals) {
        void api.terminalClose(terminal.terminalId).catch(() => undefined);
      }
      tabTerminalStores.delete(tabId);
    },
    [tabId],
  );

  const titleFor = (terminal: StoredTerminal) => {
    const base = shellLabel ?? t("panel.tabs.terminal");
    return terminal.serial > 1 ? `${base} ${terminal.serial}` : base;
  };

  const directory = cwd ? directoryName(cwd) : "";
  const activeTerminal = terminals.find((terminal) => terminal.terminalId === activeId) ?? null;

  return (
    <div className="terminal-tab" data-testid="terminal-tab">
      <div className="terminal-header">
        {terminals.length > 0 ? (
          <div className="terminal-selector" ref={selectorRef}>
            <button
              type="button"
              className="terminal-shell-select"
              aria-label={t("panel.terminal.switchLabel")}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              title={t("panel.terminal.switchLabel")}
              disabled={terminals.length <= 1}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="terminal-shell-label">
                {activeTerminal ? titleFor(activeTerminal) : t("panel.tabs.terminal")}
              </span>
              <IconChevronDown size={12} aria-hidden />
            </button>
            {menuOpen ? (
              <div className="terminal-shell-menu" role="menu">
                {terminals.map((terminal) => {
                  const selected = terminal.terminalId === activeId;
                  return (
                    <button
                      key={terminal.terminalId}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      className={cx("terminal-shell-option", selected && "is-selected")}
                      onClick={() => selectTerminal(terminal.terminalId)}
                    >
                      <span className="terminal-shell-check" aria-hidden>
                        {selected ? <IconCheck size={13} /> : null}
                      </span>
                      <span className="terminal-shell-option-label">{titleFor(terminal)}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : (
          <span className="terminal-shell-select is-empty">{t("panel.tabs.terminal")}</span>
        )}
        {directory ? (
          <span className="terminal-directory" title={cwd}>
            {directory}
          </span>
        ) : null}
        <div className="terminal-header-actions">
          <TooltipButton
            type="button"
            className="terminal-header-btn"
            tooltip={t("panel.terminal.new")}
            ariaLabel={t("panel.terminal.new")}
            onClick={addTerminal}
          >
            <IconPlus size={15} />
          </TooltipButton>
          <TooltipButton
            type="button"
            className="terminal-header-btn"
            tooltip={t("panel.terminal.close")}
            ariaLabel={t("panel.terminal.close")}
            disabled={!activeId}
            onClick={() => activeId && closeTerminal(activeId)}
          >
            <IconClose size={14} />
          </TooltipButton>
        </div>
      </div>
      <div className="terminal-stack">
        {terminals.map((terminal) => (
          <TerminalPane
            key={terminal.terminalId}
            terminalId={terminal.terminalId}
            cwd={cwd}
            active={terminal.terminalId === activeId}
            onShellLabel={handleShellLabel}
          />
        ))}
        {terminals.length === 0 ? (
          <button type="button" className="terminal-empty" onClick={addTerminal}>
            <IconPlus size={15} aria-hidden />
            <span>{t("panel.terminal.new")}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
