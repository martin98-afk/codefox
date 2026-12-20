import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createElement } from "react";
import { slotSsr } from "./helpers/slot-ssr.mjs";

const baseProps = {
  named: true,
  custom: false,
  editing: false,
  saving: false,
  serviceLabel: "DeepSeek",
  serviceBaseUrl: "https://api.deepseek.com",
  onChangeService: () => {},
  apiKeyRef: { current: null },
  nameRef: { current: null },
  apiKey: "",
  onApiKeyChange: () => {},
  name: "",
  onNameChange: () => {},
  baseUrl: "",
  onBaseUrlChange: () => {},
  commitBaseUrl: () => {},
  apiStyle: "chat_completions",
  onApiStyleChange: () => {},
  accountOnlyApiStyle: false,
  requiresApiStyleChoice: false,
};

test("provider setup shows a get-API-key link only when the preset has a key page", async (t) => {
  const ssr = await slotSsr(t);
  const { ProviderConnectionFields } = await ssr.load(
    "/src/components/settings/ProviderConnectionFields.tsx",
  );
  const withUrl = ssr.render(
    createElement(ProviderConnectionFields, {
      ...baseProps,
      apiKeyUrl: "https://platform.deepseek.com/api_keys",
    }),
    { sessionId: null },
  );
  assert.match(withUrl, /class="provider-get-key-link"/);
  const withoutUrl = ssr.render(
    createElement(ProviderConnectionFields, baseProps),
    { sessionId: null },
  );
  assert.doesNotMatch(withoutUrl, /provider-get-key-link/);
});

test("the key link opens the external console page and presets carry their URLs", async () => {
  const fields = await readFile(
    new URL("../src/components/settings/ProviderConnectionFields.tsx", import.meta.url),
    "utf8",
  );
  assert.match(fields, /api\.browserOpenExternal\(apiKeyUrl\)/);
  const presets = await readFile(
    new URL("../../../packages/shared/src/provider-presets.ts", import.meta.url),
    "utf8",
  );
  assert.match(presets, /apiKeyUrl\?: string;/);
  assert.match(presets, /apiKeyUrl: "https:\/\/platform\.deepseek\.com\/api_keys"/);
  assert.match(presets, /apiKeyUrl: "https:\/\/open\.bigmodel\.cn\/apikey\/platform"/);
  assert.match(presets, /labelKey: "settings\.apiStyleOpenCodeGo",\n\s+apiKeyUrl: "https:\/\/opencode\.ai\/auth"/);
});
