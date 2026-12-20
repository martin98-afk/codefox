import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { loadStyles } from "./helpers/styles.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

const [chatSurface, bar, styles] = await Promise.all([
  read("../src/components/ChatSurface.tsx"),
  read("../src/components/HomeWorkspaceBar.tsx"),
  loadStyles(),
]);

test("the workspace bar sits above the home composer, under the welcome tabs", () => {
  const emptyStart = chatSurface.indexOf('data-testid="home-empty"');
  const emptyEnd = chatSurface.indexOf("<SessionPane", emptyStart);
  const emptyBlock = chatSurface.slice(emptyStart, emptyEnd);
  const barAt = emptyBlock.indexOf("<HomeWorkspaceBar />");
  assert.notEqual(barAt, -1, "home composer wraps the workspace bar");
  assert.ok(emptyBlock.indexOf("<WelcomeTabStrip") < barAt);
  assert.ok(barAt < emptyBlock.indexOf("<StableComposer variant=\"home\" />"));
});

test("the project drawer searches, switches projects and offers temporary, new and manage actions", () => {
  assert.match(bar, /<AnchoredMenu/);
  assert.match(bar, /side="top"/);
  assert.match(bar, /initialFocus="input"/);
  assert.match(bar, /listSwitcherProjects\(/);
  assert.match(bar, /filterSwitcherProjects\(/);
  assert.match(bar, /project\.searchPlaceholder/);
  assert.match(bar, /newSession\(\{ projectPath: nextPath \}\)/);
  assert.match(bar, /newSession\(\{ projectPath: null \}\)/);
  assert.match(bar, /project\.noProject/);
  assert.match(bar, /nav\.newProject/);
  assert.match(bar, /void openProject\(\)/);
  assert.match(bar, /setSettingsTab\("projects"\)/);
  assert.match(bar, /project\.manage/);
  assert.match(bar, /busyRef\.current = true/);
});

test("the bar shows the checkout branch and toggles the isolated worktree for the next task", () => {
  assert.match(bar, /readSessionGitContext\(activeSessionId\)/);
  assert.match(bar, /api\.probeWorktree\(projectPath\)/);
  assert.match(bar, /isolationAvailability\(probe, t\)/);
  assert.match(bar, /createIsolatedSession\(projectPath, t\)/);
  assert.match(bar, /project\.isolatedWorktree/);
  assert.match(bar, /activeSession\?\.worktree\?\.branch/);
  assert.match(bar, /<Checkbox/);
  assert.match(bar, /home-workspace-branch/);
  assert.doesNotMatch(bar, /home-quick-actions|HomeQuickActions/);
});

test("the workspace bar is drawn as a sheet pulled out from the composer top", () => {
  const rule = styles.match(/\.home-workspace-bar \{[\s\S]*?\}/)?.[0] ?? "";
  assert.match(rule, /position:\s*relative;/);
  assert.match(rule, /z-index:\s*0;/);
  assert.match(rule, /margin:\s*0 auto -12px;/);
  assert.match(rule, /border-radius:\s*var\(--ds-composer-radius[^;]*\) var\(--ds-composer-radius/);
  assert.match(rule, /padding:\s*6px 10px 18px;/);
  assert.match(styles, /\.home-workspace-project \{[\s\S]*?border-radius:\s*var\(--radius-xs\);/);
  assert.match(styles, /\.home-workspace-branch \{[\s\S]*?display:\s*inline-flex;/);
});
