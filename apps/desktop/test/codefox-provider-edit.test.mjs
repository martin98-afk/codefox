import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { slotSsr } from "./helpers/slot-ssr.mjs";

test("editing a saved provider reveals the stored API key", async (t) => {
  const ssr = await slotSsr(t);
  const { ProviderConnectionFields } = await ssr.load(
    "/src/components/settings/ProviderConnectionFields.tsx",
  );
  const noop = () => {};
  const html = ssr.render(
    createElement(ProviderConnectionFields, {
      named: true,
      custom: false,
      editing: true,
      saving: false,
      serviceLabel: "OpenCode Go",
      serviceBaseUrl: "https://opencode.ai/inference/go/openai/v1",
      onChangeService: noop,
      apiKeyRef: { current: null },
      nameRef: { current: null },
      apiKey: "sk-live-secret",
      onApiKeyChange: noop,
      hasSavedApiKey: true,
      name: "OpenCode Go",
      onNameChange: noop,
      baseUrl: "",
      onBaseUrlChange: noop,
      commitBaseUrl: noop,
      apiStyle: "chat_completions",
      onApiStyleChange: noop,
      accountOnlyApiStyle: false,
      requiresApiStyleChoice: false,
    }),
    { sessionId: null },
  );
  assert.match(html, /<input[^>]*value="sk-live-secret"/);
  assert.match(html, /<input[^>]*type="text"/);
  assert.match(html, /(hideApiKey|隐藏 API 密钥|Hide API key)/);
});

test("the edit form loads the stored key through the provider getSecret IPC", () => {
  const dialog = readFileSync(
    new URL("../src/components/settings/ProviderSetupDialog.tsx", import.meta.url),
    "utf8",
  );
  assert.match(dialog, /api\s*\.getProviderSecret\(provider\.id\)/);
  const protocol = readFileSync(
    new URL("../../../packages/shared/src/protocol.ts", import.meta.url),
    "utf8",
  );
  assert.match(protocol, /providersGetSecret: "pi-desktop\/providers\/getSecret"/);
  const mainIpc = readFileSync(
    new URL("../electron/main/ipc/provider-ipc.ts", import.meta.url),
    "utf8",
  );
  assert.match(mainIpc, /handle\(IPC\.invoke\.providersGetSecret/);
  assert.match(mainIpc, /"providers\.getSecret"/);
});

test("the inline add-service chooser follows the single outer settings scroll", () => {
  const css = readFileSync(
    new URL("../src/styles/model-config.css", import.meta.url),
    "utf8",
  );
  const start = css.indexOf(".provider-setup-inline .service-chooser,");
  const end = css.indexOf(".provider-setup-inline .provider-setup-panes");
  assert.ok(start >= 0 && end > start, "inline chooser override is present");
  const block = css.slice(start, end);
  assert.match(block, /flex:\s*none/);
  assert.match(block, /overflow:\s*visible/);
  assert.match(block, /overscroll-behavior:\s*auto/);
});
