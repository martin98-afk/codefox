import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useAppStore } from "../stores/app-store";
import { IconPlug } from "./icons";

type WelcomeCard = {
  key: string;
  title: string;
  subtitle: string;
  onClick: () => void;
};

type WelcomePluginView = {
  pluginId: string;
  ref: string;
  title: string;
  pluginName: string;
  order: number;
};

type WelcomePlugin = {
  id: string;
  name: string;
  enabled: boolean;
  status: string;
  description?: string;
};

export type WelcomePluginCardsProps = {
  pluginViews?: WelcomePluginView[];
  plugins?: WelcomePlugin[];
  onOpenPluginPage?: (ref: string) => void;
  onOpenPluginsPage?: () => void;
};

const MAX_PRESET_CARDS = 5;

/**
 * New-task welcome cards (ported from the DriFox welcome-card idea): the empty
 * session surface lists ready plugin pages and loaded plugins as preset cards,
 * plus a marketplace entry, so a fresh task can start from a plugin instead of
 * an empty prompt. Store-backed by default; props let SSR tests feed data.
 */
export function WelcomePluginCards({
  pluginViews: pluginViewsProp,
  plugins: pluginsProp,
  onOpenPluginPage,
  onOpenPluginsPage,
}: WelcomePluginCardsProps = {}) {
  const { t } = useTranslation();
  const storePluginViews = useAppStore((state) => state.pluginViews);
  const storePlugins = useAppStore((state) => state.plugins);
  const storeOpenPluginPage = useAppStore((state) => state.openPluginPage);
  const storeSetPage = useAppStore((state) => state.setPage);
  const pluginViews = pluginViewsProp ?? storePluginViews;
  const plugins = pluginsProp ?? storePlugins;
  const openPluginPage = onOpenPluginPage ?? storeOpenPluginPage;
  const openPluginsPage =
    onOpenPluginsPage ?? (() => storeSetPage("plugins"));

  const cards = useMemo<WelcomeCard[]>(() => {
    const out: WelcomeCard[] = [];
    const coveredPlugins = new Set<string>();
    const views = [...pluginViews].sort((a, b) => a.order - b.order);
    for (const view of views) {
      if (out.length >= MAX_PRESET_CARDS) break;
      coveredPlugins.add(view.pluginId);
      out.push({
        key: `view:${view.ref}`,
        title: view.title || view.pluginName,
        subtitle: view.pluginName,
        onClick: () => openPluginPage(view.ref),
      });
    }
    for (const plugin of plugins) {
      if (out.length >= MAX_PRESET_CARDS) break;
      if (!plugin.enabled || plugin.status !== "ready") continue;
      if (coveredPlugins.has(plugin.id)) continue;
      coveredPlugins.add(plugin.id);
      out.push({
        key: `plugin:${plugin.id}`,
        title: plugin.name,
        subtitle: plugin.description || t("chat.welcomePluginsHint"),
        onClick: openPluginsPage,
      });
    }
    out.push({
      key: "market",
      title: t("chat.welcomePluginMarket"),
      subtitle: t("chat.welcomePluginMarketDesc"),
      onClick: openPluginsPage,
    });
    return out;
  }, [pluginViews, plugins, openPluginPage, openPluginsPage, t]);

  return (
    <section
      className="home-welcome-cards"
      aria-label={t("chat.welcomePluginsTitle")}
      data-testid="home-welcome-cards"
    >
      <div className="home-welcome-cards-head">
        <span className="home-welcome-cards-title">{t("chat.welcomePluginsTitle")}</span>
        <span className="home-welcome-cards-hint">{t("chat.welcomePluginsHint")}</span>
      </div>
      <div className="home-welcome-cards-grid">
        {cards.map((card) => (
          <button
            key={card.key}
            type="button"
            className="home-welcome-card"
            onClick={card.onClick}
          >
            <span className="home-welcome-card-icon" aria-hidden="true">
              <IconPlug size={16} />
            </span>
            <span className="home-welcome-card-body">
              <span className="home-welcome-card-title">{card.title}</span>
              <span className="home-welcome-card-subtitle">{card.subtitle}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
