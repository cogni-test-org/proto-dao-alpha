import assert from "node:assert/strict";
import test from "node:test";
import { runPlatformConformance } from "@cogni-test-org/node-host";
import { renderAppShellHtml } from "@cogni-test-org/node-app";
import { buildHost } from "../../dist/host.js";
import { nodeConfig } from "../../dist/node-config.js";

test("starter webapp passes platform conformance and renders compiled shell", async () => {
  const host = buildHost();
  const res = await runPlatformConformance(host);
  assert.equal(res.ok, true);
  const html = renderAppShellHtml(nodeConfig, host);
  assert.match(html, /core__health/);
});
