import assert from "node:assert/strict";
import test from "node:test";
import { runPlatformConformance } from "@cogni-test-org/node-host";
import { renderAppShellHtml } from "@cogni-test-org/node-app";
import { buildHost } from "../../dist/host.js";
import { nodeConfig } from "../../dist/node-config.js";

test("proto-dao-alpha passes platform conformance with bespoke plugin and route", async () => {
  const host = buildHost();
  const res = await runPlatformConformance(host);
  assert.equal(res.ok, true);
  assert.equal(host.tools.has("proto-dao-alpha__quote"), true);
  const route = host.routes.get("GET /api/v1/proto-dao-alpha/quote");
  assert.ok(route);
  const out = await route.handler(host);
  assert.equal(out.status, 200);
  const html = renderAppShellHtml(nodeConfig, host);
  assert.match(html, /Proto Alpha DAO/);
  assert.match(html, /proto-dao-alpha__quote/);
});
