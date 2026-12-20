import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { composerToolbar } from "./helpers/composer-toolbar.mjs";
import { slotSsr } from "./helpers/slot-ssr.mjs";

async function renderToolbar(t, overrides = {}) {
  const ssr = await slotSsr(t);
  const render = await composerToolbar(t, ssr, overrides);
  return { html: render(), ssr };
}

test("composer keeps the model and usage rings on the left, actions on the right", async (t) => {
  const { html } = await renderToolbar(t);
  const rightStart = html.indexOf('<div class="composer-right">');
  assert.ok(rightStart >= 0, "toolbar renders a right-hand action group");
  const left = html.slice(0, rightStart);
  const right = html.slice(rightStart);

  assert.match(left, /aria-label="chat\.model: Model\. chat\.reasoningLevel: Off"/);
  assert.match(left, /context-inspector-trigger/);

  assert.doesNotMatch(right, /aria-label="chat\.model: Model/);
  assert.doesNotMatch(right, /context-inspector-trigger/);
  assert.match(right, /aria-label="chat\.addFiles"/);
  assert.match(right, /aria-label="chat\.send"/);
  assert.ok(
    right.indexOf('aria-label="chat.addFiles"') < right.indexOf('aria-label="chat.send"'),
    "attach sits before the primary send action",
  );
});

test("usage rings stay hidden when there is no usage data", async (t) => {
  const zero = { inputTokens: 0, outputTokens: 0, totalTokens: 0 };
  const { html } = await renderToolbar(t, {
    contextUsage: {
      usage: zero,
      turnUsage: zero,
      contextWindow: 200_000,
      tools: [],
    },
  });
  assert.doesNotMatch(html, /context-inspector-trigger/);
  assert.doesNotMatch(html, /plan-balance-ring/);
});

test("plan balance ring renders one arc per available quota layer", async (t) => {
  const ssr = await slotSsr(t);
  const { PlanBalanceRing } = await ssr.load("/src/features/chat/composer/PlanBalanceRing.tsx");
  const empty = ssr.render(createElement(PlanBalanceRing), { sessionId: null });
  assert.equal(empty, "", "no data hides the ring");

  const filled = ssr.render(
    createElement(PlanBalanceRing, {
      usage: { rollingPercent: 40, weeklyPercent: 70, monthlyPercent: 10 },
    }),
    { sessionId: null },
  );
  assert.equal((filled.match(/plan-balance-ring-track/g) ?? []).length, 3);
  assert.equal((filled.match(/plan-balance-ring-arc/g) ?? []).length, 3);
});

test("plan balance ring appears in the toolbar when usage data is supplied", async (t) => {
  const { html } = await renderToolbar(t, {
    planBalanceUsage: {
      rollingPercent: 40,
      weeklyPercent: 70,
      monthlyPercent: 10,
      rollingResetSec: 3600,
      weeklyResetSec: 86400,
      monthlyResetSec: 1209600,
    },
  });
  const left = html.slice(0, html.indexOf('<div class="composer-right">'));
  assert.match(left, /plan-balance-ring/);
  assert.equal((left.match(/plan-balance-ring-arc/g) ?? []).length, 3);
  // DriFox-style hover card with one progress row per window (no native title).
  assert.match(left, /plan-balance-tooltip-title/);
  assert.equal((left.match(/class="plan-balance-tooltip-row"/g) ?? []).length, 3);
  assert.equal((left.match(/plan-balance-tooltip-fill/g) ?? []).length, 3);
  assert.match(left, /plan-balance-tooltip-percent[^>]*>40%</);
  assert.match(left, /plan-balance-tooltip-percent[^>]*>70%</);
  assert.match(left, /plan-balance-tooltip-percent[^>]*>10%</);
  assert.equal((left.match(/plan-balance-tooltip-row-reset/g) ?? []).length, 3);
  assert.doesNotMatch(left, /planBalanceEmpty/);
});

test("plan usage hook keeps reset countdowns from the plugin windows", async (t) => {
  const ssr = await slotSsr(t);
  const mod = await ssr.load("/src/features/chat/composer/usePlanBalanceUsage.ts");
  const mapped = mod.toPlanBalanceUsage({
    ok: true,
    usage: {
      rolling: { percent: 12, resetSec: 3600 },
      weekly: { percent: 34, resetSec: 86400 },
      monthly: null,
    },
  });
  assert.equal(mapped.rollingPercent, 12);
  assert.equal(mapped.rollingResetSec, 3600);
  assert.equal(mapped.weeklyPercent, 34);
  assert.equal(mapped.weeklyResetSec, 86400);
  assert.equal(mapped.monthlyPercent, null);
  assert.equal(mapped.monthlyResetSec, null);
});
