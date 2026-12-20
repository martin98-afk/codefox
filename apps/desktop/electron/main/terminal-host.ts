import { randomUUID } from "node:crypto";
import { existsSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";

/**
 * Work-panel interactive terminals. DriFox's terminal plugin pairs an xterm
 * renderer with a real pty; the renderer half lives in
 * `src/components/workpanel/TerminalTab.tsx`.
 *
 * `node-pty` is an optional dependency: when the native module is unavailable
 * the IPC reports `PTY_UNAVAILABLE` instead of crashing main.
 */

type Pty = {
  pid: number;
  write(data: string): void;
  resize(cols: number, rows: number): void;
  kill(signal?: string): void;
  onData(listener: (data: string) => void): { dispose(): void };
  onExit(listener: (event: { exitCode: number; signal?: number }) => void): { dispose(): void };
};

type PtyModule = {
  spawn(
    file: string,
    args: string[],
    options: {
      name: string;
      cols: number;
      rows: number;
      cwd: string;
      env: NodeJS.ProcessEnv;
    },
  ): Pty;
};

let ptyModule: PtyModule | null | undefined;

export function loadPty(): PtyModule | null {
  if (ptyModule !== undefined) return ptyModule;
  try {
    const require = createRequire(import.meta.url);
    ptyModule = require("node-pty") as PtyModule;
  } catch {
    ptyModule = null;
  }
  return ptyModule;
}

const RING_LIMIT = 240_000;
const MAX_TERMINALS = 24;

type TerminalRecord = {
  id: string;
  pty: Pty;
  shell: string;
  shellLabel: string;
  cwd: string;
  cols: number;
  rows: number;
  ring: string;
};

export type TerminalOpenInput = {
  terminalId?: unknown;
  cwd?: unknown;
  cols?: unknown;
  rows?: unknown;
};

export type TerminalOpenResult = {
  terminalId: string;
  replay: string;
  cwd: string;
  shell: string;
  shellLabel: string;
  cols: number;
  rows: number;
};

export type TerminalHostOptions = {
  onData: (terminalId: string, data: string) => void;
  onExit: (terminalId: string, exitCode: number | null) => void;
};

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, Math.round(number)));
}

function safeId(value: unknown): string {
  if (typeof value === "string" && /^[A-Za-z0-9_-]{8,80}$/.test(value)) return value;
  return `term_${randomUUID()}`;
}

function resolveCwd(value: unknown): string {
  if (typeof value === "string" && value.trim()) {
    const candidate = value.trim();
    try {
      if (existsSync(candidate) && statSync(candidate).isDirectory()) return candidate;
    } catch {
      // fall through to home
    }
  }
  return homedir();
}

function resolveShell(): { file: string; args: string[]; label: string } {
  if (process.platform === "win32") {
    const systemRoot = process.env.SystemRoot || "C:\\Windows";
    const pwsh7 = join(
      process.env.ProgramFiles || "C:\\Program Files",
      "PowerShell",
      "7",
      "pwsh.exe",
    );
    const windowsPowerShell = join(
      systemRoot,
      "System32",
      "WindowsPowerShell",
      "v1.0",
      "powershell.exe",
    );
    if (existsSync(pwsh7)) return { file: pwsh7, args: ["-NoLogo"], label: "PowerShell" };
    if (existsSync(windowsPowerShell)) {
      return { file: windowsPowerShell, args: ["-NoLogo"], label: "PowerShell" };
    }
    return {
      file: process.env.ComSpec || "cmd.exe",
      args: [],
      label: "Command Prompt",
    };
  }
  const shell = process.env.SHELL || (process.platform === "darwin" ? "/bin/zsh" : "/bin/bash");
  return { file: shell, args: [], label: shell.split("/").filter(Boolean).pop() || shell };
}

export class TerminalHost {
  private readonly terminals = new Map<string, TerminalRecord>();

  constructor(private readonly options: TerminalHostOptions) {}

  open(input: TerminalOpenInput): TerminalOpenResult {
    const cols = clampInt(input.cols, 80, 2, 400);
    const rows = clampInt(input.rows, 24, 1, 200);
    const requestedId =
      typeof input.terminalId === "string" && input.terminalId.trim()
        ? safeId(input.terminalId.trim())
        : null;

    const existing = requestedId ? this.terminals.get(requestedId) : undefined;
    if (existing) {
      if (existing.cols !== cols || existing.rows !== rows) {
        existing.cols = cols;
        existing.rows = rows;
        try {
          existing.pty.resize(cols, rows);
        } catch {
          // The pty may have just exited.
        }
      }
      return {
        terminalId: existing.id,
        replay: existing.ring,
        cwd: existing.cwd,
        shell: existing.shell,
        shellLabel: existing.shellLabel,
        cols: existing.cols,
        rows: existing.rows,
      };
    }

    const pty = loadPty();
    if (!pty) {
      throw Object.assign(new Error("node-pty is unavailable"), {
        errorCode: "PTY_UNAVAILABLE",
      });
    }
    if (this.terminals.size >= MAX_TERMINALS) {
      throw Object.assign(new Error("Too many open terminals"), {
        errorCode: "RATE_LIMITED",
      });
    }

    const terminalId = requestedId ?? `term_${randomUUID()}`;
    const cwd = resolveCwd(input.cwd);
    const shell = resolveShell();
    const child = pty.spawn(shell.file, shell.args, {
      name: "xterm-256color",
      cols,
      rows,
      cwd,
      env: {
        ...process.env,
        TERM: "xterm-256color",
        COLORTERM: "truecolor",
      },
    });
    const record: TerminalRecord = {
      id: terminalId,
      pty: child,
      shell: shell.file,
      shellLabel: shell.label,
      cwd,
      cols,
      rows,
      ring: "",
    };
    this.terminals.set(terminalId, record);
    child.onData((data) => {
      record.ring += data;
      if (record.ring.length > RING_LIMIT) {
        record.ring = record.ring.slice(record.ring.length - RING_LIMIT);
      }
      this.options.onData(terminalId, data);
    });
    child.onExit(({ exitCode }) => {
      if (this.terminals.get(terminalId) === record) {
        this.terminals.delete(terminalId);
      }
      this.options.onExit(terminalId, exitCode ?? null);
    });
    return {
      terminalId,
      replay: "",
      cwd,
      shell: shell.file,
      shellLabel: shell.label,
      cols,
      rows,
    };
  }

  input(terminalId: unknown, data: unknown): { ok: true } {
    const record = this.require(terminalId);
    if (typeof data !== "string") {
      throw Object.assign(new Error("terminal data must be a string"), {
        errorCode: "INVALID_ARGUMENT",
      });
    }
    record.pty.write(data.slice(0, 1_000_000));
    return { ok: true };
  }

  resize(terminalId: unknown, cols: unknown, rows: unknown): { ok: true } {
    const record = this.require(terminalId);
    const nextCols = clampInt(cols, record.cols, 2, 400);
    const nextRows = clampInt(rows, record.rows, 1, 200);
    record.cols = nextCols;
    record.rows = nextRows;
    record.pty.resize(nextCols, nextRows);
    return { ok: true };
  }

  close(terminalId: unknown): { ok: true } {
    if (typeof terminalId !== "string") return { ok: true };
    const record = this.terminals.get(terminalId);
    if (!record) return { ok: true };
    this.terminals.delete(terminalId);
    try {
      record.pty.kill();
    } catch {
      // Already gone.
    }
    return { ok: true };
  }

  detach(_terminalId: unknown): { ok: true } {
    // Output is broadcast on the renderer event channel; each mounted terminal
    // filters by id. The pty intentionally stays alive across tab switches.
    return { ok: true };
  }

  disposeAll(): void {
    for (const id of [...this.terminals.keys()]) this.close(id);
  }

  private require(terminalId: unknown): TerminalRecord {
    if (typeof terminalId !== "string") {
      throw Object.assign(new Error("terminalId required"), { errorCode: "INVALID_ARGUMENT" });
    }
    const record = this.terminals.get(terminalId);
    if (!record) {
      throw Object.assign(new Error("terminal is not open"), { errorCode: "NOT_FOUND" });
    }
    return record;
  }
}
