import { sidebarModuleVisible, type ThemePreference } from "@pi-desktop/shared";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useUpdateState } from "../hooks/use-update-state";
import { api } from "../lib/api";
import { usePluginBrowseState } from "../features/plugins/browse-state";
import {
  SidebarPluginEntries,
  useHasSidebarPluginEntries,
} from "../features/plugin-pages/SidebarPluginEntries";
import { useSettingsPersistence } from "../features/settings/useSettingsPersistence";
import { useAppStore } from "../stores/app-store";
import { BrandLogo } from "./BrandLogo";
import { AnchoredMenu } from "./settings/AnchoredMenu";
import {
  IconChevronRight,
  IconClock,
  IconCloudDown,
  IconDownload,
  IconHelp,
  IconMonitor,
  IconMoon,
  IconNewSession,
  IconPalette,
  IconPin,
  IconPlug,
  IconSliders,
  IconSun,
} from "./icons";
import { SettingsToggle, cx, TooltipButton } from "./ui";

/**
 * The sidebar's primary destinations, above the session lists: start a new
 * task, the Scheduled page, the plugin marketplace, then plugin pages.
 * Labelled rows rather than footer icons, so each destination reads without
 * a tooltip.
 */
export function SidebarPrimaryNav({
  onNewTask,
  onBeforeNavigate,
}: {
  onNewTask: () => void;
  /** Dismiss sidebar-owned menus before the destination changes. */
  onBeforeNavigate?: () => void;
}) {
  const { t } = useTranslation();
  const page = useAppStore((s) => s.page);
  const setPage = useAppStore((s) => s.setPage);
  const navBack = useAppStore((s) => s.navBack);
  const canNavBack = useAppStore((s) => s.canNavBack);
  const modules = useAppStore((s) => s.settings?.sidebarModules);
  const showNewTask = sidebarModuleVisible(modules, "newTask");
  const showScheduled = sidebarModuleVisible(modules, "scheduled");
  const showPluginMarket = sidebarModuleVisible(modules, "pluginMarket");
  const showPluginEntries = useHasSidebarPluginEntries();
  const openPluginMarket = () => {
    usePluginBrowseState.getState().setTab("market");
    setPage("plugins");
  };

  // Hiding every built-in destination must not hide plugin entries.
  if (!showNewTask && !showScheduled && !showPluginMarket && !showPluginEntries) return null;

  return (
    <nav className="sidebar-primary-nav" aria-label={t("nav.primary")}>
      {showNewTask && (
        <button
          type="button"
          className="sidebar-primary-item"
          data-nav="new-task"
          onClick={() => {
            onBeforeNavigate?.();
            onNewTask();
          }}
        >
          <IconNewSession size={15} aria-hidden />
          <span className="sidebar-primary-label">{t("nav.newTask")}</span>
        </button>
      )}
      {showScheduled && (
        <button
          type="button"
          className={cx("sidebar-primary-item", page === "scheduled" && "active")}
          data-nav="scheduled"
          aria-current={page === "scheduled" ? "page" : undefined}
          onClick={() => {
            onBeforeNavigate?.();
            setPage("scheduled");
          }}
        >
          <IconClock size={15} aria-hidden />
          <span className="sidebar-primary-label">{t("scheduled.title")}</span>
        </button>
      )}
      {showPluginMarket && (
        <button
          type="button"
          className={cx("sidebar-primary-item", page === "plugins" && "active")}
          data-nav="plugins"
          aria-current={page === "plugins" ? "page" : undefined}
          onClick={() => {
            onBeforeNavigate?.();
            // A second activation returns to where the user came from.
            if (page === "plugins") {
              if (canNavBack()) navBack();
              else setPage("chat");
              return;
            }
            openPluginMarket();
          }}
        >
          <IconPlug size={15} aria-hidden />
          <span className="sidebar-primary-label">{t("nav.pluginMarket")}</span>
        </button>
      )}
      {showPluginEntries && <SidebarPluginEntries onBeforeNavigate={onBeforeNavigate} />}
    </nav>
  );
}

const THEME_MODES: ReadonlyArray<{
  id: ThemePreference;
  labelKey: "settings.themeSystem" | "settings.themeLight" | "settings.themeDark";
  Icon: typeof IconSun;
}> = [
  { id: "system", labelKey: "settings.themeSystem", Icon: IconMonitor },
  { id: "light", labelKey: "settings.themeLight", Icon: IconSun },
  { id: "dark", labelKey: "settings.themeDark", Icon: IconMoon },
];

/**
 * Footer: a DriFox-style account/menu row. The whole row is clickable — its
 * left side opens the quick menu popover, while the right button enters
 * Settings directly.
 */
export function SidebarFooter() {
  const { t } = useTranslation();
  const settingsOpen = useAppStore((s) => s.settingsOpen);
  const openSettings = useAppStore((s) => s.openSettings);
  const setSettingsTab = useAppStore((s) => s.setSettingsTab);
  const setSettingsAnchor = useAppStore((s) => s.setSettingsAnchor);
  const version = useAppStore((s) => s.version);
  const showBuildVersion = useAppStore((s) =>
    sidebarModuleVisible(s.settings?.sidebarModules, "buildVersion"),
  );
  const update = useUpdateState();
  const { settings, saveSettings } = useSettingsPersistence();
  const [menuOpen, setMenuOpen] = useState(false);
  const [alwaysOnTop, setAlwaysOnTop] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let saved = false;
    try {
      saved = window.localStorage.getItem("codefox.windowAlwaysOnTop") === "1";
    } catch {
      saved = false;
    }
    if (!saved) return;
    setAlwaysOnTop(true);
    void api
      .setWindowAlwaysOnTop(true)
      .then((result) => {
        if (!cancelled && typeof result?.alwaysOnTop === "boolean") {
          setAlwaysOnTop(result.alwaysOnTop);
        }
      })
      .catch(() => {
        if (!cancelled) setAlwaysOnTop(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleAlwaysOnTop = () => {
    const next = !alwaysOnTop;
    setAlwaysOnTop(next);
    try {
      window.localStorage.setItem("codefox.windowAlwaysOnTop", next ? "1" : "0");
    } catch { /* ignore */ }
    void api
      .setWindowAlwaysOnTop(next)
      .then((result) => {
        if (typeof result?.alwaysOnTop === "boolean") setAlwaysOnTop(result.alwaysOnTop);
      })
      .catch(() => setAlwaysOnTop(!next));
  };

  // An update only earns the accent dot once it is actionable — a pending
  // check or a failed one keeps the chip quiet.
  const updateReady =
    update?.status === "available" || update?.status === "downloaded";
  const appVersion = update?.currentVersion || version?.version || "";
  const buildLabel = updateReady
    ? `v${update?.availableVersion ?? appVersion}`
    : update?.status === "checking"
      ? t("updates.checking")
      : appVersion
        ? `v${appVersion}`
        : t("nav.buildUnknown");
  const appName = version?.name || "CodeFox";
  const currentTheme = settings?.theme;
  const updateValue =
    update?.status === "checking"
      ? t("updates.checking")
      : updateReady
        ? `v${update?.availableVersion ?? appVersion}`
        : appVersion
          ? `v${appVersion}`
          : t("nav.buildUnknown");
  const closeMenu = () => setMenuOpen(false);
  const navigate = (action: () => void) => {
    closeMenu();
    action();
  };
  const checkUpdates = () => {
    if (updateReady) {
      setSettingsAnchor("updates.title");
      setSettingsTab("about");
      return;
    }
    void api.updatesCheck().catch(() => undefined);
  };

  return (
    <div className="sidebar-footer no-drag">
      <AnchoredMenu
        className="footer-account"
        open={menuOpen}
        onClose={closeMenu}
        menuClassName="sidebar-account-menu"
        label={appName}
        role="dialog"
        align="start"
        side="top"
        initialFocus="none"
        trigger={(ref) => (
          <button
            ref={ref}
            type="button"
            className={cx("footer-account-trigger", menuOpen && "active")}
            data-nav="account"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="footer-account-avatar" aria-hidden="true">
              <BrandLogo size={20} />
            </span>
            <span className="footer-account-copy">
              <span className="footer-account-name">{appName}</span>
              {showBuildVersion ? (
                <span className="footer-account-version" data-nav="build">
                  <span className="footer-build-version">{buildLabel}</span>
                  {updateReady ? <span className="footer-build-dot" aria-hidden /> : null}
                </span>
              ) : null}
            </span>
          </button>
        )}
      >
        <div className="sidebar-account-card">
          <div className="sidebar-account-head">
            <span className="sidebar-account-head-avatar" aria-hidden="true">
              <BrandLogo size={34} />
            </span>
            <span className="sidebar-account-head-copy">
              <span className="sidebar-account-head-name">{appName}</span>
              <span className="sidebar-account-head-version">
                {appVersion ? `v${appVersion}` : t("nav.buildUnknown")}
              </span>
            </span>
          </div>
          <div className="sidebar-account-quick">
            <div className="sidebar-account-row sidebar-account-theme">
              <span className="sidebar-account-row-label">
                <IconSun size={15} aria-hidden />
                {t("nav.appearanceMode")}
              </span>
              <div
                className="sidebar-account-theme-modes"
                role="group"
                aria-label={t("nav.appearanceMode")}
              >
                {THEME_MODES.map(({ id, labelKey, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className="sidebar-account-theme-mode"
                    aria-label={t(labelKey)}
                    aria-pressed={currentTheme === id}
                    title={t(labelKey)}
                    onClick={() => void saveSettings({ theme: id }).catch(() => undefined)}
                  >
                    <Icon size={14} aria-hidden />
                  </button>
                ))}
              </div>
            </div>
            <div className="sidebar-account-row">
              <span className="sidebar-account-row-label">
                <IconPin size={15} aria-hidden />
                {t("nav.alwaysOnTop")}
              </span>
              <SettingsToggle
                checked={alwaysOnTop}
                label={t("nav.alwaysOnTop")}
                onChange={toggleAlwaysOnTop}
              />
            </div>
          </div>
          <div className="sidebar-account-sep" aria-hidden="true" />
          <div className="sidebar-account-list">
            <button
              type="button"
              className="sidebar-account-row"
              onClick={() => navigate(() => openSettings("appearance"))}
            >
              <IconPalette size={15} aria-hidden />
              <span className="sidebar-account-row-text">{t("settings.appearance")}</span>
              <IconChevronRight size={13} aria-hidden />
            </button>
            <button
              type="button"
              className="sidebar-account-row"
              onClick={() => navigate(() => openSettings("sync"))}
            >
              <IconCloudDown size={15} aria-hidden />
              <span className="sidebar-account-row-text">{t("settings.nav.sync")}</span>
              <IconChevronRight size={13} aria-hidden />
            </button>
            <button
              type="button"
              className="sidebar-account-row"
              onClick={() =>
                navigate(() => {
                  usePluginBrowseState.getState().setTab("installed");
                  useAppStore.getState().closeSettings();
                  useAppStore.getState().setPage("plugins");
                })
              }
            >
              <IconPlug size={15} aria-hidden />
              <span className="sidebar-account-row-text">{t("plugins.openSettings")}</span>
              <IconChevronRight size={13} aria-hidden />
            </button>
            <button
              type="button"
              className="sidebar-account-row"
              onClick={() =>
                navigate(() => {
                  void api.openFeedback().catch(() => undefined);
                })
              }
            >
              <IconHelp size={15} aria-hidden />
              <span className="sidebar-account-row-text">{t("nav.helpFeedback")}</span>
              <IconChevronRight size={13} aria-hidden />
            </button>
            {showBuildVersion ? (
              <button
                type="button"
                className={cx("sidebar-account-row", updateReady && "has-update")}
                onClick={() => {
                  closeMenu();
                  checkUpdates();
                }}
              >
                <IconDownload size={15} aria-hidden />
                <span className="sidebar-account-row-text">{t("nav.checkForUpdates")}</span>
                <span className="sidebar-account-row-value">{updateValue}</span>
              </button>
            ) : null}
            <button
              type="button"
              className="sidebar-account-row"
              onClick={() => navigate(() => openSettings())}
            >
              <IconSliders size={15} aria-hidden />
              <span className="sidebar-account-row-text">{t("nav.settings")}</span>
              <IconChevronRight size={13} aria-hidden />
            </button>
          </div>
        </div>
      </AnchoredMenu>
      <TooltipButton
        type="button"
        className={cx("footer-settings", settingsOpen && "active")}
        data-nav="settings"
        tooltip={t("nav.settings")}
        ariaLabel={t("nav.settings")}
        aria-haspopup="dialog"
        aria-expanded={settingsOpen}
        onClick={() => {
          closeMenu();
          openSettings();
        }}
      >
        <IconSliders size={15} aria-hidden />
      </TooltipButton>
    </div>
  );
}
