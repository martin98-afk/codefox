import xtermUrl from "../vendor/xterm/xterm.js?url";
import fitUrl from "../vendor/xterm/fit.js?url";
import "../vendor/xterm/xterm.css";

/** Minimal shape of the vendored xterm.js 4 UMD build (DriFox). */
export type XtermTerminal = {
  cols: number;
  rows: number;
  options: Record<string, unknown>;
  open(container: HTMLElement): void;
  write(data: string): void;
  focus(): void;
  blur?(): void;
  dispose(): void;
  onData(listener: (data: string) => void): { dispose(): void };
  loadAddon(addon: { activate(terminal: XtermTerminal): void; dispose(): void }): void;
  resize(cols: number, rows: number): void;
  scrollToBottom(): void;
  attachCustomKeyEventHandler(handler: (event: KeyboardEvent) => boolean): void;
  getSelection(): string;
  clearSelection(): void;
  paste?(data: string): void;
};

export type XtermFitAddon = {
  activate(terminal: XtermTerminal): void;
  dispose(): void;
  fit(): void;
  proposeDimensions(): { cols: number; rows: number } | undefined;
};

type XtermGlobal = Window & {
  Terminal?: new (options: Record<string, unknown>) => XtermTerminal;
  FitAddon?: { FitAddon: new () => XtermFitAddon };
};

let loader: Promise<void> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("terminal asset failed to load")), {
      once: true,
    });
    document.head.appendChild(script);
  });
}

export function ensureXterm(): Promise<void> {
  if (!loader) {
    loader = (async () => {
      const global = window as XtermGlobal;
      if (!global.Terminal) await loadScript(xtermUrl);
      if (!global.FitAddon) await loadScript(fitUrl);
      if (!global.Terminal) throw new Error("terminal renderer unavailable");
    })().catch((error) => {
      loader = null;
      throw error;
    });
  }
  return loader;
}

export function xtermGlobals(): {
  Terminal: new (options: Record<string, unknown>) => XtermTerminal;
  FitAddon: { FitAddon: new () => XtermFitAddon };
} {
  const global = window as XtermGlobal;
  if (!global.Terminal || !global.FitAddon) {
    throw new Error("terminal renderer unavailable");
  }
  return { Terminal: global.Terminal, FitAddon: global.FitAddon };
}
