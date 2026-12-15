import { defineNodeExtensions } from "@cogni-test-org/extension-kit";
import type { NodeHost } from "@cogni-test-org/node-host";

export const nodeExtensions = defineNodeExtensions<NodeHost>({
  tools: (host) => [
    {
      id: "proto-dao-alpha__quote",
      description: "Returns a bespoke node-owned quote for Proto Alpha DAO",
      execute: () => ({
        node: host.config.slug,
        symbol: "ALPHA-USDC",
        price: 1.42,
      }),
    },
  ],
  routes: (host) => [
    {
      method: "GET",
      path: `/api/v1/${host.config.slug}/quote`,
      summary: "Node-owned bespoke quote route twin",
      handler: () => ({
        status: 200,
        body: {
          node: host.config.slug,
          symbol: "ALPHA-USDC",
          price: 1.42,
          source: "node-extensions.ts",
        },
      }),
    },
  ],
});
