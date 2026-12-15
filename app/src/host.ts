import { createNodeHost } from "@cogni-test-org/node-host";
import { nodeConfig } from "./node-config.js";
import { nodeExtensions } from "./node-extensions.js";
import { readRepoIdentity } from "./repo-identity.js";

export function buildHost() {
  const id = readRepoIdentity("starter-dao-webapp", "dao-webapp-default");
  return createNodeHost({
    config: {
      slug: id.slug,
      nodeId: id.nodeId,
      templateId: id.templateId,
      name: nodeConfig.name,
      hook: id.hook,
    },
    extensions: nodeExtensions,
  });
}
