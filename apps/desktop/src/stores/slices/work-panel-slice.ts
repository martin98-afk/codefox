import type { SessionSummary } from "@pi-desktop/shared";
import { receiveFileManagerEntry, recordFileManagerOpen } from "../../lib/project-file-manager-tab";
import { carryProjectPluginView } from "../../lib/project-plugin-view-carry";
import { api } from "../../lib/api";
import { isRemoteSession } from "../../lib/remote-session-safety";
import {
  FILE_MANAGER_PLUGIN_TAB,
  activateWorkPanelTabState,
  browserPluginTab,
  browserTabLabel,
  closeAllWorkPanelTabsState,
  closeOtherWorkPanelTabsState,
  closeWorkPanelTabState,
  createWorkPanelFileRequest,
  emptyWorkPanelContext,
  fileWorkPanelTab,
  newWorkPanelTab,
  normalizeWorkPanelFilePath,
  openWorkPanelTabReplacingStartState,
  openWorkPanelTabState,
  parsePluginViewRef,
  reorderWorkPanelTabsState,
  replaceWorkPanelTabState,
  sanitizeWorkPanelTabsState,
  subagentWorkPanelTab,
  switchWorkPanelContextState,
  type WorkPanelContext,
  type WorkPanelTab,
} from "../../lib/work-panel-tabs";
import {
  WORK_PANEL_COMPACT_MIN_WIDTH,
  WORK_PANEL_DEFAULT_WIDTH,
  WORK_PANEL_MIN_WIDTH,
} from "../../lib/work-panel-resize";
import type { AppState } from "../app-state";
import type { StoreAccess } from "./types";

const WORK_PANEL_STORAGE_KEY = "pi.desktop.workPanel";

export function loadWorkPanelWidth(): number {
  try {
    const raw = localStorage.getItem(WORK_PANEL_STORAGE_KEY);
    if (!raw) return WORK_PANEL_DEFAULT_WIDTH;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const width = Number(parsed.width);
    // Only the former sidebar-reopen path stored widths below the regular
    // minimum; that width was lent to the sidebar, not chosen by the user.
    return Number.isFinite(width)
      ? Math.max(WORK_PANEL_MIN_WIDTH, Math.round(width))
      : WORK_PANEL_DEFAULT_WIDTH;
  } catch {
    return WORK_PANEL_DEFAULT_WIDTH;
  }
}

function saveWorkPanelWidth(width: number): void {
  try {
    localStorage.setItem(WORK_PANEL_STORAGE_KEY, JSON.stringify({ width }));
  } catch {
    // best-effort persistence
  }
}

export function currentWorkPanelContext(state: AppState): WorkPanelContext {
  const tabs = sanitizeWorkPanelTabsState({
    tabs: state.workPanelTabs,
    activeTabId: state.activeWorkPanelTabId,
  });
  return {
    open: state.workPanelOpen,
    tabs: tabs.tabs,
    activeTabId: tabs.activeTabId,
    fileRequest: state.workPanelFileRequest,
  };
}

/**
 * Context key for the sessionless home (the initial page, where no
 * conversation exists yet). Its work-panel context is not shared with any
 * session and is replaced as soon as a session becomes active.
 */
const HOME_WORK_PANEL_KEY = "";

function panelSessionKey(sessionId: string | undefined): string {
  return sessionId ?? HOME_WORK_PANEL_KEY;
}

function isVisiblePanelSession(
  state: AppState,
  sessionId: string | undefined,
  pending: (sessionId: string) => boolean,
): boolean {
  const key = panelSessionKey(sessionId);
  return panelSessionKey(state.activeSessionId) === key && !pending(key);
}

export function switchWorkPanelSession(
  state: AppState,
  nextSessionId?: string,
  createdSession?: SessionSummary,
): Pick<
  AppState,
  | "fileManagerTabReceipts"
  | "workPanelContexts"
  | "workPanelOpen"
  | "workPanelTabs"
  | "activeWorkPanelTabId"
  | "workPanelFileRequest"
> {
  const switched = switchWorkPanelContextState(
    state.workPanelContexts,
    state.activeSessionId,
    currentWorkPanelContext(state),
    nextSessionId,
  );
  const session = createdSession ?? state.sessions.find((item) => item.id === nextSessionId);
  const received = receiveFileManagerEntry(state, session, switched.visible);
  const carried = carryProjectPluginView({
    pluginViews: state.pluginViews,
    from: {
      session: state.sessions.find((item) => item.id === state.activeSessionId),
      context: state.activeSessionId ? switched.contexts[state.activeSessionId] ?? currentWorkPanelContext(state) : currentWorkPanelContext(state),
    },
    to: { session, context: received?.context ?? switched.visible },
  });
  let visible = carried ?? received?.context ?? switched.visible;
  const baseVisible = visible;
  if (visible.open && visible.tabs.length === 0) {
    const start = newWorkPanelTab();
    visible = { ...visible, tabs: [start], activeTabId: start.id };
  }
  const changed = Boolean(received || carried) || visible !== baseVisible;
  return {
    fileManagerTabReceipts: received?.receipts ?? state.fileManagerTabReceipts,
    workPanelContexts: changed && nextSessionId ? { ...switched.contexts, [nextSessionId]: visible } : switched.contexts,
    workPanelOpen: visible.open,
    workPanelTabs: visible.tabs,
    activeWorkPanelTabId: visible.activeTabId,
    workPanelFileRequest: visible.fileRequest,
  };
}

export type WorkPanelSliceDependencies = StoreAccess & {
  isSessionSelectionPending: (sessionId: string) => boolean;
};

/**
 * The remote path a work-panel file open resolves to: the host file tab's
 * resource, or the file-manager view a local session would have preferred
 * (a remote session downgrades that view to the host read-only preview).
 * Tool, subagent, review, and other plugin tabs have no remote surface, so
 * they resolve to null and stay closed.
 */
export function remoteFileTabPath(tab: WorkPanelTab): string | null {
  if (tab.kind === "file") return tab.resource ?? null;
  if (tab.kind !== "plugin") return null;
  const ref = parsePluginViewRef(tab.resource);
  if (!ref
    || ref.pluginId !== FILE_MANAGER_PLUGIN_TAB.pluginId
    || ref.viewId !== FILE_MANAGER_PLUGIN_TAB.viewId) return null;
  return tab.location ? normalizeWorkPanelFilePath(tab.location) : null;
}

export function createWorkPanelSlice({
  get,
  set,
  isSessionSelectionPending,
}: WorkPanelSliceDependencies): Pick<
  AppState,
  "openSubagentTab"
  | "openWorkPanel"
  | "toggleWorkPanel"
  | "acknowledgePluginViewOpen"
  | "openWorkPanelTab"
  | "openNewWorkPanelTab"
  | "replaceWorkPanelTab"
  | "openWorkPanelTabForSession"
  | "activateWorkPanelTab"
  | "reorderWorkPanelTabs"
  | "closeWorkPanelTab"
  | "closeOtherWorkPanelTabs"
  | "closeAllWorkPanelTabs"
  | "collapseWorkPanel"
  | "resetWorkPanelContext"
  | "setWorkPanelWidth"
  | "setWorkPanelYieldedWidth"
  | "openFileInWorkPanel"
  | "openUrlInWorkPanel"
  | "updateBrowserWorkPanelTab"
  | "restoreBrowserWorkPanelTabs"
> {
  let workPanelFileRequestSeq = 0;
  let remoteFileRequestSeq = 0;
  const nextFileRequest = (tab?: WorkPanelTab): WorkPanelContext["fileRequest"] => {
    if (!tab || tab.kind !== "file" || !tab.resource) return null;
    return createWorkPanelFileRequest(tab, ++workPanelFileRequestSeq);
  };
  const closeBrowserWorkPanelTab = (sessionId: string, tabId: string) => {
    void api.pluginViewClose("pi.browser", "browser", { sessionId, tabId })
      .catch((error) => get().showToast(String(error), { variant: "error" }));
  };

  return {
  openSubagentTab: (delegationId, agentName) => {
    const id = delegationId.trim();
    if (!id) return;
    get().openWorkPanelTab(subagentWorkPanelTab(id, agentName || undefined));
  },

  openWorkPanel: () => {
    const state = get();
    const sessionId = panelSessionKey(state.activeSessionId);
    const current = currentWorkPanelContext(state);
    const context =
      current.tabs.length > 0
        ? current
        : (() => {
            const start = newWorkPanelTab();
            return { ...current, tabs: [start], activeTabId: start.id };
          })();
    set({
      workPanelOpen: true,
      workPanelTabs: context.tabs,
      activeWorkPanelTabId: context.activeTabId,
      workPanelContexts: {
        ...state.workPanelContexts,
        [sessionId]: { ...context, open: true },
      },
    });
  },

  toggleWorkPanel: () => {
    const state = get();
    if (state.workPanelOpen) {
      state.collapseWorkPanel();
      return;
    }
    state.openWorkPanel();
  },

  openWorkPanelTabForSession: (sessionId, tab) => {
    const current = get();
    const session = current.sessions.find((item) => item.id === sessionId);
    if (isRemoteSession(session) || sessionId.startsWith("remote:")) {
      // A remote session has no local tab strip: a file open becomes a
      // read-only preview request for the remote workspace view. Tool and
      // plugin surfaces stay local-only, so their tabs stay closed as before.
      const path = remoteFileTabPath(tab);
      if (!path) return;
      // A `remote:` id with no session record renders an empty panel, so only
      // an inventory-backed remote session may reveal it; the request itself
      // stays harmless for a later remount.
      const affectsVisibleSession = Boolean(session) && isVisiblePanelSession(
        current,
        sessionId,
        isSessionSelectionPending,
      );
      set({
        remoteFileRequest: { sessionId, path, seq: ++remoteFileRequestSeq },
        ...(affectsVisibleSession ? { workPanelOpen: true } : {}),
      });
      return;
    }
    set((state) => {
      const affectsVisibleSession = isVisiblePanelSession(
        state,
        sessionId,
        isSessionSelectionPending,
      );
      const context = affectsVisibleSession
        ? currentWorkPanelContext(state)
        : state.workPanelContexts[sessionId] ?? emptyWorkPanelContext();
      const next = openWorkPanelTabReplacingStartState(
        {
          tabs: context.tabs,
          activeTabId: context.activeTabId,
        },
        tab,
      );
      if (next.tabs === context.tabs && next.activeTabId === context.activeTabId) return {};
      const fileRequest = nextFileRequest(tab) ?? context.fileRequest;
      const nextContext: WorkPanelContext = {
        open: true,
        tabs: next.tabs,
        activeTabId: next.activeTabId,
        fileRequest,
      };
      return {
        ...recordFileManagerOpen(state, sessionId, tab),
        workPanelContexts: {
          ...state.workPanelContexts,
          [sessionId]: nextContext,
        },
        ...(affectsVisibleSession
          ? {
              workPanelOpen: true,
              workPanelTabs: next.tabs,
              activeWorkPanelTabId: next.activeTabId,
              workPanelFileRequest: fileRequest,
            }
          : {}),
      };
    });
  },
  acknowledgePluginViewOpen: (sessionId, tabId, requestId) => {
    set((state) => {
      const visible = state.activeSessionId === sessionId && !isSessionSelectionPending(sessionId);
      const context = visible ? currentWorkPanelContext(state) : state.workPanelContexts[sessionId];
      if (!context) return {};
      const tab = context.tabs.find((item) => item.id === tabId);
      const request = tab?.openRequest;
      if (!request || request.id !== requestId || request.handled) return {};
      const tabs = context.tabs.map((item) => item === tab
        ? { ...item, openRequest: { ...request, handled: true } } : item);
      return {
        workPanelContexts: { ...state.workPanelContexts, [sessionId]: { ...context, tabs } },
        ...(visible ? { workPanelTabs: tabs } : {}),
      };
    });
  },
  openWorkPanelTab: (tab) => {
    get().openWorkPanelTabForSession(panelSessionKey(get().activeSessionId), tab);
  },
  openNewWorkPanelTab: () => {
    const sessionId = panelSessionKey(get().activeSessionId);
    // DriFox: the workbench has at most one start page; the + trigger is a
    // no-op while it exists.
    if (get().workPanelTabs.some((tab) => tab.kind === "new")) return;
    get().openWorkPanelTabForSession(sessionId, newWorkPanelTab());
  },
  replaceWorkPanelTab: (sourceTabId, tab) => {
    set((state) => {
      const sessionId = panelSessionKey(state.activeSessionId);
      if (
        isRemoteSession(state.sessions.find((session) => session.id === state.activeSessionId)) ||
        sessionId.startsWith("remote:")
      ) return {};
      const next = replaceWorkPanelTabState(
        {
          tabs: state.workPanelTabs,
          activeTabId: state.activeWorkPanelTabId,
        },
        sourceTabId,
        tab,
      );
      const activeTab = next.tabs.find((item) => item.id === next.activeTabId);
      const fileRequest = nextFileRequest(activeTab) ?? state.workPanelFileRequest;
      const nextContext: WorkPanelContext = {
        open: true,
        tabs: next.tabs,
        activeTabId: next.activeTabId,
        fileRequest,
      };
      return {
        ...recordFileManagerOpen(state, sessionId, tab),
        workPanelOpen: true,
        workPanelTabs: next.tabs,
        activeWorkPanelTabId: next.activeTabId,
        workPanelFileRequest: fileRequest,
        workPanelContexts: {
          ...state.workPanelContexts,
          [sessionId]: nextContext,
        },
      };
    });
  },
  activateWorkPanelTab: (tabId) => {
    set((state) => {
      const sessionId = panelSessionKey(state.activeSessionId);
      const next = activateWorkPanelTabState(
        {
          tabs: state.workPanelTabs,
          activeTabId: state.activeWorkPanelTabId,
        },
        tabId,
      );
      const activeTab = next.tabs.find((tab) => tab.id === next.activeTabId);
      const fileRequest = nextFileRequest(activeTab) ?? state.workPanelFileRequest;
      const nextContext: WorkPanelContext = {
        open: state.workPanelOpen,
        tabs: next.tabs,
        activeTabId: next.activeTabId,
        fileRequest,
      };
      return {
        activeWorkPanelTabId: next.activeTabId,
        workPanelFileRequest: fileRequest,
        workPanelContexts: {
          ...state.workPanelContexts,
          [sessionId]: nextContext,
        },
      };
    });
  },
  reorderWorkPanelTabs: (sourceTabId, targetTabId, insertAfter) => {
    set((state) => {
      const sessionId = panelSessionKey(state.activeSessionId);
      const next = reorderWorkPanelTabsState(
        {
          tabs: state.workPanelTabs,
          activeTabId: state.activeWorkPanelTabId,
        },
        sourceTabId,
        targetTabId,
        insertAfter,
      );
      if (next.tabs === state.workPanelTabs) return {};
      const nextContext: WorkPanelContext = {
        open: state.workPanelOpen,
        tabs: next.tabs,
        activeTabId: next.activeTabId,
        fileRequest: state.workPanelFileRequest,
      };
      return {
        workPanelTabs: next.tabs,
        activeWorkPanelTabId: next.activeTabId,
        workPanelContexts: {
          ...state.workPanelContexts,
          [sessionId]: nextContext,
        },
      };
    });
  },
  closeWorkPanelTab: (tabId) => {
    const current = get();
    const browserTab = current.workPanelTabs.find(
      (tab) => tab.id === tabId && tab.resource === "pi.browser/browser",
    );
    if (browserTab) {
      closeBrowserWorkPanelTab(panelSessionKey(current.activeSessionId), browserTab.id);
    }
    set((state) => {
      const sessionId = panelSessionKey(state.activeSessionId);
      const closed = closeWorkPanelTabState(
        {
          tabs: state.workPanelTabs,
          activeTabId: state.activeWorkPanelTabId,
        },
        tabId,
      );
      // DriFox: closing the last tab never leaves the panel tab-less; a fresh
      // start page tab takes its place.
      let tabs = closed.tabs;
      let activeTabId = closed.activeTabId;
      if (tabs.length === 0) {
        const start = newWorkPanelTab();
        tabs = [start];
        activeTabId = start.id;
      }
      const activeTab = tabs.find((tab) => tab.id === activeTabId);
      const fileRequest = nextFileRequest(activeTab) ?? state.workPanelFileRequest;
      const nextContext: WorkPanelContext = {
        open: state.workPanelOpen,
        tabs,
        activeTabId,
        fileRequest,
      };
      return {
        workPanelTabs: tabs,
        activeWorkPanelTabId: activeTabId,
        workPanelOpen: state.workPanelOpen,
        workPanelFileRequest: fileRequest,
        workPanelContexts: {
          ...state.workPanelContexts,
          [sessionId]: nextContext,
        },
      };
    });
  },
  closeOtherWorkPanelTabs: (tabId) => {
    const current = get();
    const sessionId = panelSessionKey(current.activeSessionId);
    const state = {
      tabs: current.workPanelTabs,
      activeTabId: current.activeWorkPanelTabId,
    };
    const next = closeOtherWorkPanelTabsState(state, tabId);
    if (next === state) return;
    for (const tab of state.tabs) {
      if (tab.id !== tabId && tab.resource === "pi.browser/browser") {
        closeBrowserWorkPanelTab(sessionId, tab.id);
      }
    }
    const activeTab = next.tabs.find((tab) => tab.id === next.activeTabId);
    const fileRequest = nextFileRequest(activeTab) ?? current.workPanelFileRequest;
    const nextContext: WorkPanelContext = {
      open: current.workPanelOpen,
      tabs: next.tabs,
      activeTabId: next.activeTabId,
      fileRequest,
    };
    set({
      workPanelTabs: next.tabs,
      activeWorkPanelTabId: next.activeTabId,
      workPanelFileRequest: fileRequest,
      workPanelContexts: {
        ...current.workPanelContexts,
        [sessionId]: nextContext,
      },
    });
  },
  closeAllWorkPanelTabs: () => {
    const current = get();
    const sessionId = panelSessionKey(current.activeSessionId);
    const state = {
      tabs: current.workPanelTabs,
      activeTabId: current.activeWorkPanelTabId,
    };
    const next = closeAllWorkPanelTabsState(state);
    if (next === state) return;
    for (const tab of state.tabs) {
      if (tab.resource === "pi.browser/browser") {
        closeBrowserWorkPanelTab(sessionId, tab.id);
      }
    }
    let tabs = next.tabs;
    let activeTabId = next.activeTabId;
    if (tabs.length === 0) {
      const start = newWorkPanelTab();
      tabs = [start];
      activeTabId = start.id;
    }
    const nextContext: WorkPanelContext = {
      open: current.workPanelOpen,
      tabs,
      activeTabId,
      fileRequest: null,
    };
    set({
      workPanelTabs: tabs,
      activeWorkPanelTabId: activeTabId,
      workPanelFileRequest: null,
      workPanelContexts: {
        ...current.workPanelContexts,
        [sessionId]: nextContext,
      },
    });
  },
  collapseWorkPanel: () => {
    const state = get();
    const sessionId = panelSessionKey(state.activeSessionId);
    if (!state.workPanelOpen) return;
    set({
      workPanelOpen: false,
      workPanelContexts: {
        ...state.workPanelContexts,
        [sessionId]: { ...currentWorkPanelContext(state), open: false },
      },
    });
  },
  resetWorkPanelContext: () => {
    set((state) => switchWorkPanelSession(state));
  },
  setWorkPanelWidth: (width) => {
    const committedWidth = Math.round(width);
    set({
      workPanelWidth: Math.max(WORK_PANEL_MIN_WIDTH, committedWidth),
      // An explicit resize replaces any width lent to a reopened sidebar.
      workPanelYieldedWidth: null,
    });
    saveWorkPanelWidth(get().workPanelWidth);
  },
  setWorkPanelYieldedWidth: (width) => {
    const next =
      width === null
        ? null
        : Math.max(WORK_PANEL_COMPACT_MIN_WIDTH, Math.round(width));
    if (get().workPanelYieldedWidth === next) return;
    set({ workPanelYieldedWidth: next });
  },

  openFileInWorkPanel: (path, mimeType, position) => {
    get().openWorkPanelTab(fileWorkPanelTab(path, mimeType, position));
  },
  updateBrowserWorkPanelTab: (event) => {
    const sessionId = panelSessionKey(event.sessionId || undefined);
    if (!event.tabId || !event.url) return;
    set((state) => {
      const visible = isVisiblePanelSession(
        state,
        sessionId,
        isSessionSelectionPending,
      );
      const context = visible ? currentWorkPanelContext(state) : state.workPanelContexts[sessionId];
      if (!context || !context.tabs.some((tab) => tab.id === event.tabId && tab.resource === "pi.browser/browser")) return {};
      const tabs = context.tabs.map((tab) => tab.id === event.tabId
        ? { ...tab, location: event.url, label: !event.isLoading && !event.loadError && event.title ? event.title : browserTabLabel(event.url) }
        : tab);
      return { ...(visible ? { workPanelTabs: tabs } : {}),
        workPanelContexts: { ...state.workPanelContexts, [sessionId]: { ...context, tabs } } };
    });
  },
  restoreBrowserWorkPanelTabs: (sessionId, pages) => {
    if (!sessionId || isRemoteSession(get().sessions.find((session) => session.id === sessionId)) || sessionId.startsWith("remote:")) return;
    set((state) => {
      const visible = state.activeSessionId === sessionId && !isSessionSelectionPending(sessionId);
      const context = visible ? currentWorkPanelContext(state) : state.workPanelContexts[sessionId] ?? emptyWorkPanelContext();
      const retained = pages.flatMap((page): WorkPanelTab[] => {
        const tabId = page.tabId;
        if (page.sessionId !== sessionId || !tabId || context.tabs.some((tab) => tab.id === tabId)) return [];
        return [{ ...browserPluginTab(), id: tabId, location: page.url, label: page.title || browserTabLabel(page.url) }];
      });
      const last = retained.at(-1);
      if (!last) return {};
      const next = { ...context, tabs: [...context.tabs, ...retained], activeTabId: context.activeTabId ?? last.id };
      return {
        workPanelContexts: { ...state.workPanelContexts, [sessionId]: next },
        ...(visible ? { workPanelTabs: next.tabs, activeWorkPanelTabId: next.activeTabId } : {}),
      };
    });
  },
  openUrlInWorkPanel: (url) => {
    if (isRemoteSession(get().sessions.find((session) => session.id === get().activeSessionId))) return;
    const hasBrowser = get().pluginViews.some(
      (view) => view.pluginId === "pi.browser" && view.viewId === "browser",
    );
    if (!hasBrowser) {
      if (/^https?:\/\//i.test(url.trim())) {
        // `shell.openExternal` rejects when the OS has no handler or a policy
        // blocks the URL; without this the click looked like a no-op.
        void api
          .browserOpenExternal(url.trim())
          .catch((error) => get().showToast(String(error), { variant: "error" }));
      }
      return;
    }
    get().openWorkPanelTab(browserPluginTab(url));
  },
  };
}
