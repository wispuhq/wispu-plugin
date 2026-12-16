// Emit only the four files reviewed for the directory. The portable MCP
// schema forbids extra fields on streamable-http servers. OpenAI's directory
// needs an explicit OAuth extension when submitting a remote server.
// https://developers.openai.com/plugins/build/plugins
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = new URL("../plugins/wispu-openai/", import.meta.url);
const source = (path) => readFileSync(new URL(path, root), "utf8");

export function reviewFiles() {
  const config = JSON.parse(source("mcp.json"));
  const base = "https://wispu.app";
  assert.deepEqual(config.mcpServers, {
    wispu: { type: "streamable-http", url: base + "/api/mcp/openai" },
  });
  config.mcpServers.wispu.extensions = {
    "com.openai": {
      auth: {
        type: "oauth",
        authorizationUrl: base + "/oauth/authorize",
        tokenUrl: base + "/api/v1/oauth/token",
        registrationUrl: base + "/api/v1/oauth/register",
        client: { mode: "dcr" },
        baseScopes: ["wispu"],
      },
    },
  };
  return {
    "plugin.json": source("plugin.json"),
    "mcp.json": JSON.stringify(config, null, 2) + "\n",
    "assets/icon.png": readFileSync(new URL("assets/icon.png", root)),
    "skills/wispu/SKILL.md": source("skills/wispu/SKILL.md"),
  };
}

// Validate the final ZIP without extracting any archive-controlled paths.
// Refuse duplicate entries, extra files and stale bytes from a prior release.
export function checkArchive(path) {
  const files = reviewFiles();
  const listing = execFileSync("unzip", ["-Z1", resolve(path)], { encoding: "utf8" });
  const names = listing.trimEnd().split("\n");
  assert.deepEqual(names.sort(), Object.keys(files).sort(), "Unexpected review archive entries");
  for (const [name, body] of Object.entries(files)) {
    const bytes = execFileSync("unzip", ["-p", resolve(path), name]);
    assert.ok(bytes.equals(Buffer.from(body)), "Review archive mismatch in " + name);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const output = process.argv[2];
  if (!output?.endsWith(".zip")) throw Error("Supply a new .zip path");
  const files = reviewFiles();
  const dir = mkdtempSync(join(tmpdir(), "wispu-review-"));
  try {
    mkdirSync(join(dir, "skills/wispu"), { recursive: true });
    mkdirSync(join(dir, "assets"));
    for (const [name, body] of Object.entries(files))
      writeFileSync(join(dir, name), body);
    const zip = execFileSync("zip", ["-X", "-q", "-", ...Object.keys(files)], {
      cwd: dir,
    });
    writeFileSync(output, zip, { flag: "wx" });
    checkArchive(output);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
