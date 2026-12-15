import type { NodeAppConfig } from "@cogni-test-org/node-app";

export const nodeConfig: NodeAppConfig = {
  name: "Proto Alpha DAO",
  tagline: "Custom sovereign node running on Cogni Platform",
  navItems: [
    { href: "/version", label: "Version" },
    { href: "/api/v1/alpha/quote", label: "Alpha Quote API" },
    { href: "/.well-known/agent.json", label: "Agent JSON" },
  ],
};
