import { app } from "electron";
import { IPC } from "@pi-desktop/shared";
import type { IpcRegistrar } from "./types";
import { TerminalHost } from "../terminal-host";

export type TerminalIpcDependencies = {
  registrar: IpcRegistrar;
  sendToRenderer: (channel: string, payload: unknown) => void;
};

/**
 * Renderer-facing IPC for work-panel terminals. The pty service is
 * renderer-independent: switching tabs keeps shells alive, and only closing
 * the tab (or the app) kills them.
 */
export function registerTerminalIpc({
  registrar,
  sendToRenderer,
}: TerminalIpcDependencies): void {
  const host = new TerminalHost({
    onData: (terminalId, data) =>
      sendToRenderer(IPC.event.terminalData, { terminalId, data }),
    onExit: (terminalId, exitCode) =>
      sendToRenderer(IPC.event.terminalExit, { terminalId, exitCode }),
  });
  app.once("will-quit", () => host.disposeAll());

  registrar.handle(IPC.invoke.terminalOpen, async (payload: unknown) => {
    const input =
      payload && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : {};
    return host.open(input);
  });
  registrar.handle(
    IPC.invoke.terminalInput,
    async (payload: { terminalId?: unknown; data?: unknown } = {}) =>
      host.input(payload?.terminalId, payload?.data),
  );
  registrar.handle(
    IPC.invoke.terminalResize,
    async (payload: { terminalId?: unknown; cols?: unknown; rows?: unknown } = {}) =>
      host.resize(payload?.terminalId, payload?.cols, payload?.rows),
  );
  registrar.handle(
    IPC.invoke.terminalClose,
    async (payload: { terminalId?: unknown } = {}) =>
      host.close(payload?.terminalId),
  );
  registrar.handle(
    IPC.invoke.terminalDetach,
    async (payload: { terminalId?: unknown } = {}) =>
      host.detach(payload?.terminalId),
  );
}
