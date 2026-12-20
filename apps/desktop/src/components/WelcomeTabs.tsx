/**
 * Tabs of the new-task welcome card. The strip sits right above the home
 * composer: the built-in conversation tab keeps the hero and preset plugin
 * cards, and every plugin `welcomeTab` slot entry adds one tab whose card is
 * that plugin's component. The active entry renders in the home stack.
 */
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  resolvePluginLocalizedString,
  type PluginWelcomeTabSlotProps,
} from "@pi-desktop/plugin-sdk";
import type { SlotEntry } from "../plugins/renderer-slots/registry";
import {
  SlotBoundary,
  slotElement,
  useSlotEntries,
} from "../plugins/renderer-slots/use-slots";

export const CONVERSATION_WELCOME_TAB = "conversation";

/** Stable tab id for one plugin `welcomeTab` registration. */
export function welcomeTabEntryId(entry: SlotEntry): string {
  return `plugin:${entry.id}`;
}

export function useWelcomeTabEntries(): SlotEntry[] {
  return useSlotEntries("welcomeTab");
}

export function WelcomeTabStrip({
  entries,
  activeId,
  onSelect,
}: {
  entries: readonly SlotEntry[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const { t, i18n } = useTranslation();
  const stripRef = useRef<HTMLDivElement>(null);
  const items = [
    { id: CONVERSATION_WELCOME_TAB, title: t("chat.welcomeTabConversation") },
    ...entries.map((entry) => ({
      id: welcomeTabEntryId(entry),
      title: resolvePluginLocalizedString(entry.title, i18n.language),
    })),
  ];
  const move = (delta: number) => {
    const index = items.findIndex((item) => item.id === activeId);
    if (index < 0 || items.length < 2) return;
    const next = (index + delta + items.length) % items.length;
    onSelect(items[next].id);
    stripRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      .item(next)?.focus();
  };
  return (
    <div
      ref={stripRef}
      className="home-welcome-tabs"
      role="tablist"
      aria-label={t("chat.welcomeTabsLabel")}
      data-testid="home-welcome-tabs"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
      }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          id={`welcome-tab-${item.id}`}
          type="button"
          role="tab"
          className="home-welcome-tab"
          aria-selected={item.id === activeId}
          aria-controls={`welcome-panel-${item.id}`}
          tabIndex={item.id === activeId ? 0 : -1}
          onClick={() => onSelect(item.id)}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}

/** The active plugin welcome tab, inside its own slot mount and error boundary. */
export function WelcomeTabPanel({ entry }: { entry: SlotEntry }) {
  const props: PluginWelcomeTabSlotProps = { active: true };
  return (
    <div
      className="home-welcome-tab-panel"
      role="tabpanel"
      id={`welcome-panel-${welcomeTabEntryId(entry)}`}
      aria-labelledby={`welcome-tab-${welcomeTabEntryId(entry)}`}
      data-testid="home-welcome-tab-panel"
    >
      <SlotBoundary entry={entry}>{slotElement(entry, props)}</SlotBoundary>
    </div>
  );
}
