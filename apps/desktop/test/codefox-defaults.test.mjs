import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("default theme boots light across html, renderer, launcher, settings and main", async () => {
  const [html, mainEntry, shellRuntime, launcher, themeRow, mainState, lifecycle] =
    await Promise.all([
      read("../index.html"),
      read("../src/main.tsx"),
      read("../src/features/app/useAppShellRuntime.tsx"),
      read("../src/components/PluginLauncher.tsx"),
      read("../src/components/settings/ThemeRow.tsx"),
      read("../electron/main/bootstrap/main-state.ts"),
      read("../electron/main/bootstrap/app-lifecycle.ts"),
    ]);
  assert.match(html, /data-theme="light"/);
  assert.match(mainEntry, /document\.documentElement\.dataset\.theme = "light";/);
  assert.match(shellRuntime, /settings\?\.theme \?\? "light"/);
  assert.match(launcher, /\.catch\(\(\) => applyTheme\("light"\)\)/);
  assert.match(themeRow, /settings\.theme \?\? "light"/);
  assert.match(mainState, /appThemePreference = "light";/);
  assert.match(lifecycle, /let next: "system" \| "light" \| "dark" = "light";/);
});

test("CodeFox ships its own version instead of the upstream beta number", async () => {
  const [protocol, rootPkgText, desktopPkgText] = await Promise.all([
    read("../../../packages/shared/src/protocol.ts"),
    read("../../../package.json"),
    read("../package.json"),
  ]);
  assert.match(protocol, /APP_VERSION = "0\.1\.0"/);
  assert.equal(JSON.parse(rootPkgText).version, "0.1.0");
  assert.equal(JSON.parse(desktopPkgText).version, "0.1.0");
});

test("new-task empty state mounts the welcome cards between the hero and composer", async () => {
  const chatSurface = await read("../src/components/ChatSurface.tsx");
  assert.match(chatSurface, /import \{ WelcomePluginCards \} from "\.\/WelcomePluginCards";/);
  const hero = chatSurface.indexOf('<div className="empty-hero">');
  const cards = chatSurface.indexOf("<WelcomePluginCards />");
  const composer = chatSurface.indexOf("home-composer-wrap");
  assert.ok(hero >= 0 && cards > hero && cards < composer);
});
