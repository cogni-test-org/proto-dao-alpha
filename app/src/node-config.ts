import type { NodeAppConfig } from "@cogni-test-org/node-app";

export const nodeConfig: NodeAppConfig = {
  name: "Cogni Starter DAO",
  tagline: "Thin sovereign webapp built on Cogni Platform",
  navItems: [
    { href: "/version", label: "Version" },
    { href: "/.well-known/agent.json", label: "Agent JSON" },
  ],
};
