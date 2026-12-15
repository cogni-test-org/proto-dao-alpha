import fs from "node:fs";
import path from "node:path";

export function readRepoIdentity(fallbackSlug: string, fallbackTemplateId: string) {
  const specPath = path.resolve(process.cwd(), ".cogni/repo-spec.yaml");
  if (!fs.existsSync(specPath)) {
    return {
      slug: fallbackSlug,
      nodeId: "00000000-0000-4000-8000-000000000000",
      templateId: fallbackTemplateId,
      hook: "Sovereign Cogni node",
    };
  }
  const raw = fs.readFileSync(specPath, "utf8");
  const pick = (key: string) => {
    const m = raw.match(new RegExp(`^\\s*${key}:\\s*"?([^"\n]+)"?`, "m"));
    return m?.[1]?.trim();
  };
  return {
    slug: pick("name") ?? fallbackSlug,
    nodeId: pick("node_id") ?? "00000000-0000-4000-8000-000000000000",
    templateId: pick("template_id") ?? fallbackTemplateId,
    hook: pick("hook") ?? "Sovereign Cogni node",
  };
}
