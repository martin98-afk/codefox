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

test("the inline setup leaves scrolling to the settings page only", async () => {
  const css = await read("../src/styles/model-config.css");
  const panel = css.match(/\.provider-setup-inline\s*\{[^}]*\}/)?.[0] ?? "";
  assert.doesNotMatch(panel, /overflow[^:]*:\s*(auto|scroll)/);
  assert.doesNotMatch(panel, /max-height:/);
  assert.match(css, /\.provider-setup-inline\s+\.provider-models-list[\s\S]{0,160}?max-height:\s*none/);
  assert.match(css, /\.provider-setup-inline\s+\.provider-chosen-list[\s\S]{0,160}?max-height:\s*none/);
});

test("model catalog status sits at the top of the settings page", async () => {
  const source = await read("../src/components/settings/ModelConfigPage.tsx");
  const stack = source.indexOf("settings-stack model-config-page");
  const catalog = source.indexOf('className="model-catalog-status"', stack);
  const providersCard = source.indexOf('<section className="settings-card-block">', stack);
  assert.ok(stack >= 0 && catalog > stack && catalog < providersCard);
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
