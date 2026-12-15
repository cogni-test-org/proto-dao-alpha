import { createNodeHttpServer } from "@cogni-test-org/node-host";
import { renderAppShellHtml } from "@cogni-test-org/node-app";
import { buildHost } from "./host.js";
import { nodeConfig } from "./node-config.js";

const host = buildHost();
const server = createNodeHttpServer(host, {
  renderHomeHtml: (h) => renderAppShellHtml(nodeConfig, h),
});
const port = Number(process.env.PORT ?? 3200);
server.listen(port, "0.0.0.0", () => {
  console.log(`Listening on :${port} as ${host.config.slug} (${host.config.templateId})`);
});
