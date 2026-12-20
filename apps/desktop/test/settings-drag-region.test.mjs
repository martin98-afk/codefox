import { readSettingsSource } from "./helpers/source-contracts.mjs";
import assert from "node:assert/strict";
import test from "node:test";
import { loadStyles } from "./helpers/styles.mjs";

const settingsSource = await readSettingsSource();
const globalStyles = await loadStyles();

test("the Settings page drags by its transparent top band and the back button opts out", () => {
  // Settings fills the window flush to the top edge, so it owns a transparent
  // drag band the shell no longer shows. The back button stays clickable.
  assert.match(settingsSource, /className="settings-page-drag"/);
  assert.match(settingsSource, /className="settings-back-btn"/);
  assert.match(globalStyles, /\.settings-page-drag\s*\{[^}]*-webkit-app-region:\s*drag;/s);
  assert.match(globalStyles, /\.settings-back-btn\s*\{[^}]*-webkit-app-region:\s*no-drag;/s);
});

test("the Settings rail keeps the shared width token", () => {
  assert.match(
    globalStyles,
    /\.settings-shell-full \.settings-nav\s*\{[^}]*width:\s*var\(--ds-settings-nav-width\);[^}]*flex:\s*0 0 var\(--ds-settings-nav-width\);/s,
  );
  assert.match(globalStyles, /--ds-settings-nav-width:\s*275px;/);
});
