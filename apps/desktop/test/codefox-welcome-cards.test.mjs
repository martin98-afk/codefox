import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { slotSsr } from "./helpers/slot-ssr.mjs";

test("new-task welcome cards list ready plugin pages, plugins, and the market", async (t) => {
  const ssr = await slotSsr(t);
  const { WelcomePluginCards } = await ssr.load("/src/components/WelcomePluginCards.tsx");
  const html = ssr.render(
    createElement(WelcomePluginCards, {
      pluginViews: [
        {
          pluginId: "pi.browser",
          ref: "pi.browser/browser",
          title: "Browser",
          pluginName: "Browser plugin",
          order: 0,
        },
      ],
      plugins: [
        {
          id: "pi.file-manager",
          name: "File Manager",
          enabled: true,
          status: "ready",
          description: "Browse project files",
        },
      ],
      onOpenPluginPage: () => {},
      onOpenPluginsPage: () => {},
    }),
    { sessionId: null },
  );
  assert.match(html, /data-testid="home-welcome-cards"/);
  assert.match(html, /Browser/);
  assert.match(html, /File Manager/);
  assert.match(html, /Browse project files/);
  assert.match(html, /Plugin market|chat\.welcomePluginMarket/);
  assert.equal((html.match(/class="home-welcome-card"/g) ?? []).length, 3);
});
