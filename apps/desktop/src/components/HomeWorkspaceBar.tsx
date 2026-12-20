import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useTranslation } from "react-i18next";
import type { WorktreeProbeResult } from "@pi-desktop/shared";
import { api } from "../lib/api";
import { readSessionGitContext } from "../lib/session-git-context";
import {
  filterSwitcherProjects,
  listSwitcherProjects,
  normalizeProjectPath,
  switcherProjectName,
} from "../lib/sidebar-preferences";
import { isRemoteSession } from "../lib/remote-session-safety";
import { useAppStore } from "../stores/app-store";
import {
  createIsolatedSession,
  isolationAvailability,
  type IsolationProbeState,
} from "../features/worktree/worktree-actions";
import { AnchoredMenu } from "./settings/AnchoredMenu";
import { Checkbox, cx } from "./ui";
import {
  IconBranch,
  IconChat,
  IconCheck,
  IconChevronDown,
  IconFolder,
  IconNewProject,
  IconSearch,
} from "./icons";

type ProbeState = IsolationProbeState;

/**
 * The new-task workspace bar above the home composer: the project drawer
 * (search, switch, temporary chat, new project, manage projects), the
 * checkout's branch, and the isolated-worktree switch for the next task.
 */
export function HomeWorkspaceBar() {
  const { t } = useTranslation();
  const activeSessionId = useAppStore((state) => state.activeSessionId);
  const activeSession = useAppStore((state) =>
    state.activeSessionId
      ? state.sessions.find((session) => session.id === state.activeSessionId)
      : undefined,
  );
  const workspace = useAppStore((state) => state.workspace);
  const openProjectPaths = useAppStore((state) => state.openProjectPaths);
  const openProjects = useAppStore((state) => state.openProjects);
  const projectMeta = useAppStore((state) => state.projectMeta);
  const projectSort = useAppStore((state) => state.projectSort);
  const newSession = useAppStore((state) => state.newSession);
  const openProject = useAppStore((state) => state.openProject);
  const setSettingsTab = useAppStore((state) => state.setSettingsTab);
  const showToast = useAppStore((state) => state.showToast);

  const remote = isRemoteSession(activeSession);
  const projectPath = activeSession
    ? activeSession.projectPath?.trim() || null
    : workspace?.path?.trim() || null;
  const projectName = projectPath
    ? switcherProjectName(
        projectPath,
        projectMeta[normalizeProjectPath(projectPath) ?? ""]?.name ??
          (normalizeProjectPath(workspace?.path) === normalizeProjectPath(projectPath)
            ? workspace?.name
            : undefined),
      )
    : null;
  const activeKey = normalizeProjectPath(projectPath) ?? "";
  const isolated = Boolean(activeSession?.worktree);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const [gitBranch, setGitBranch] = useState<string | null>(null);
  const [probe, setProbe] = useState<ProbeState>("unknown");

  const projects = useMemo(
    () =>
      listSwitcherProjects({
        openProjectPaths,
        openProjects,
        workspace,
        projectMeta,
        projectSort,
      }),
    [openProjectPaths, openProjects, workspace, projectMeta, projectSort],
  );
  const visible = useMemo(() => filterSwitcherProjects(projects, query), [projects, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  const reportError = useCallback(
    (error: unknown) => {
      showToast(error instanceof Error ? error.message : String(error), { variant: "error" });
    },
    [showToast],
  );

  const selectProject = useCallback(
    async (nextPath: string) => {
      if (busy || busyRef.current) return;
      close();
      if (normalizeProjectPath(nextPath) === activeKey) return;
      busyRef.current = true;
      setBusy(true);
      try {
        await newSession({ projectPath: nextPath });
      } catch (error) {
        reportError(error);
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [activeKey, busy, close, newSession, reportError],
  );

  const selectTemporary = useCallback(async () => {
    if (busy || busyRef.current) return;
    close();
    if (activeSession && !projectPath) return;
    busyRef.current = true;
    setBusy(true);
    try {
      await newSession({ projectPath: null });
    } catch (error) {
      reportError(error);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [activeSession, busy, close, newSession, projectPath, reportError]);

  const toggleIsolated = useCallback(async () => {
    if (busy || busyRef.current || !projectPath || remote) return;
    busyRef.current = true;
    setBusy(true);
    try {
      if (isolated) {
        await newSession({ projectPath });
      } else {
        await createIsolatedSession(projectPath, t);
      }
    } catch (error) {
      reportError(error);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [busy, isolated, newSession, projectPath, remote, reportError, t]);

  // Branch of the session's checkout (the project, or the session's worktree).
  useEffect(() => {
    if (!activeSessionId || !projectPath || remote) {
      setGitBranch(null);
      return;
    }
    let cancelled = false;
    setGitBranch(activeSession?.worktree?.branch ?? null);
    void readSessionGitContext(activeSessionId).then(
      (context) => {
        if (cancelled) return;
        setGitBranch(context?.branch ?? activeSession?.worktree?.branch ?? null);
      },
      () => {
        if (cancelled) return;
        setGitBranch(activeSession?.worktree?.branch ?? null);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [activeSessionId, projectPath, remote, activeSession?.worktree?.branch]);

  // Whether this project can host an isolated worktree at all.
  useEffect(() => {
    if (!projectPath || remote) {
      setProbe("unknown");
      return;
    }
    let cancelled = false;
    setProbe("checking");
    void api.probeWorktree(projectPath).then(
      (result: WorktreeProbeResult) => {
        if (!cancelled) setProbe(result);
      },
      () => {
        if (!cancelled) setProbe("unknown");
      },
    );
    return () => {
      cancelled = true;
    };
  }, [projectPath, remote]);

  const availability = isolationAvailability(probe, t);

  useEffect(() => {
    if (!open) return;
    const current = visible.findIndex((project) => project.key === activeKey);
    setHighlight(current >= 0 ? current : 0);
  }, [activeKey, open, visible]);

  useEffect(() => {
    if (!open) return;
    document
      .querySelector<HTMLElement>(`[data-workspace-index="${highlight}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [highlight, open]);

  const moveHighlight = (delta: number) => {
    if (visible.length === 0) return;
    setHighlight((current) => (current + delta + visible.length) % visible.length);
  };

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveHighlight(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveHighlight(-1);
    } else if (event.key === "Enter") {
      const target = visible[highlight];
      if (!target) return;
      event.preventDefault();
      void selectProject(target.path);
    }
  };

  return (
    <div className="home-workspace-bar" data-testid="home-workspace-bar">
      <AnchoredMenu
        className="home-workspace-project-anchor"
        open={open}
        onClose={close}
        menuClassName="home-project-switcher-menu home-workspace-project-menu"
        label={t("project.switchProject")}
        role="menu"
        align="start"
        side="top"
        initialFocus="input"
        onMenuKeyDown={onMenuKeyDown}
        trigger={(ref) => (
          <button
            ref={ref}
            type="button"
            className="home-workspace-project"
            data-testid="home-workspace-project"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`${t("project.switchProject")}: ${projectName ?? t("project.noProject")}`}
            title={projectPath ?? t("project.noProjectHint")}
            disabled={busy}
            onClick={() => {
              if (open) {
                close();
                return;
              }
              setQuery("");
              setOpen(true);
            }}
          >
            {projectPath ? (
              <IconFolder size={14} aria-hidden />
            ) : (
              <IconChat size={14} aria-hidden />
            )}
            <span className="home-workspace-project-name">
              {projectName ?? t("project.noProject")}
            </span>
            <IconChevronDown className="home-workspace-project-chevron" size={12} aria-hidden />
          </button>
        )}
      >
        <label className="home-project-switcher-search">
          <IconSearch size={13} aria-hidden />
          <span className="sr-only">{t("project.searchPlaceholder")}</span>
          <input
            type="text"
            value={query}
            placeholder={t("project.searchPlaceholder")}
            aria-label={t("project.searchPlaceholder")}
            aria-controls="home-workspace-project-list"
            aria-activedescendant={
              visible[highlight] ? `home-workspace-option-${highlight}` : undefined
            }
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div
          className="home-project-switcher-list"
          id="home-workspace-project-list"
          role="none"
        >
          {visible.length === 0 ? (
            <div className="home-project-switcher-empty">{t("project.noSearchResults")}</div>
          ) : (
            visible.map((project, index) => {
              const current = project.key === activeKey;
              return (
                <button
                  key={project.key}
                  id={`home-workspace-option-${index}`}
                  type="button"
                  role="menuitemradio"
                  tabIndex={-1}
                  aria-checked={current}
                  data-workspace-index={index}
                  title={project.path}
                  className={cx(
                    "home-project-switcher-item",
                    current && "is-current",
                    highlight === index && "is-active",
                  )}
                  disabled={busy}
                  onMouseEnter={() => setHighlight(index)}
                  onClick={() => void selectProject(project.path)}
                >
                  <IconFolder size={14} aria-hidden />
                  <span className="home-project-switcher-item-name">{project.name}</span>
                  {current ? (
                    <IconCheck size={14} className="home-project-switcher-check" aria-hidden />
                  ) : null}
                </button>
              );
            })
          )}
        </div>
        <div className="home-project-switcher-divider" aria-hidden />
        <button
          type="button"
          role="menuitem"
          className="home-project-switcher-item"
          disabled={busy}
          onClick={() => void selectTemporary()}
        >
          <IconChat size={14} aria-hidden />
          <span className="home-project-switcher-item-name">{t("project.noProject")}</span>
        </button>
        <button
          type="button"
          role="menuitem"
          className="home-project-switcher-item"
          disabled={busy}
          onClick={() => {
            close();
            void openProject();
          }}
        >
          <IconNewProject size={14} aria-hidden />
          <span className="home-project-switcher-item-name">{t("nav.newProject")}</span>
        </button>
        <button
          type="button"
          role="menuitem"
          className="home-project-switcher-item"
          disabled={busy}
          onClick={() => {
            close();
            setSettingsTab("projects");
          }}
        >
          <IconFolder size={14} aria-hidden />
          <span className="home-project-switcher-item-name">{t("project.manage")}</span>
        </button>
      </AnchoredMenu>

      {gitBranch ? (
        <span
          className="home-workspace-branch"
          title={t("nav.hoverCardBranchAria", { name: gitBranch })}
          data-testid="home-workspace-branch"
        >
          <IconBranch size={13} aria-hidden />
          <span className="home-workspace-branch-name">{gitBranch}</span>
        </span>
      ) : null}

      {projectPath && !remote ? (
        <Checkbox
          className="home-workspace-isolated"
          label={t("project.isolatedWorktree")}
          checked={isolated}
          disabled={busy || availability.disabled}
          title={availability.reason}
          onChange={() => void toggleIsolated()}
        />
      ) : null}
    </div>
  );
}
