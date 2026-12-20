import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("provider setup switches inline inside the settings page instead of a floating modal", async () => {
  const [modelPage, dialog] = await Promise.all([
    read("../src/components/settings/ModelConfigPage.tsx"),
    read("../src/components/settings/ProviderSetupDialog.tsx"),
  ]);
  // The inline panel replaces the provider list when a setup target is active.
  assert.match(modelPage, /<ProviderSetupDialog\s+inline\s+key=\{setupFor\}/);
  // The dialog offers an inline branch that renders without the portal/backdrop.
  assert.match(dialog, /inline\?: boolean;/);
  assert.match(dialog, /if \(inline\) \{[\s\S]*?className="provider-setup-inline"[\s\S]*?role="region"/);
});

test("the inline setup panel owns a viewport-bounded scroll area", async () => {
  const css = await read("../src/styles/model-config.css");
  assert.match(css, /\.provider-setup-inline\s*\{[^}]*max-height:/s);
  assert.match(css, /\.provider-setup-inline\s*\{[^}]*overflow-y:\s*auto/s);
});

test("DriFox provider artwork is injected for the built-in presets", async () => {
  const monogram = await read("../src/components/settings/ServiceMonogram.tsx");
  assert.match(monogram, /assets\/providers\/codebuddy\.svg/);
  assert.match(monogram, /assets\/providers\/deepseek\.svg/);
  assert.match(monogram, /assets\/providers\/gemini\.svg/);
  assert.match(monogram, /assets\/providers\/github\.svg/);
  assert.match(monogram, /assets\/providers\/qwen\.svg/);
  assert.match(monogram, /assets\/providers\/zhipu\.svg/);
  assert.match(monogram, /assets\/providers\/volcengine\.svg/);
  assert.match(monogram, /className="service-monogram-img"/);
});
