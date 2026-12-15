import test from "node:test";
import { reviewFiles } from "./openai-package.mjs";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");
const json = (path) => JSON.parse(read(path));
const catalog = json("catalog/public-mcp-tools.snapshot.json");
const selected = catalog.filter((action) => action.directory);
const pkg = "plugins/wispu-openai/";
const named = read(pkg + "skills/wispu/SKILL.md");
const direct = "plugins/wispu/";
const files = reviewFiles();
const connector = JSON.parse(files["mcp.json"]).mcpServers;
test("the review archive includes only the directory skill and its two manifests", () => {
  assert.deepEqual(Object.keys(files), [
    "plugin.json",
    "mcp.json",
    "skills/wispu/SKILL.md",
  ]);
  const portable = json(pkg + "mcp.json").mcpServers;
  assert.deepEqual(portable, {
    wispu: { type: "streamable-http", url: connector.wispu.url },
  });
  assert.deepEqual(files["skills/wispu/SKILL.md"], named);
  assert.deepEqual(JSON.parse(files["plugin.json"]), json(pkg + "plugin.json"));
});

test("review skill covers precisely the reviewed actions and only two writes", () => {
  assert.equal(selected.length, 16);
  assert.deepEqual(
    selected
      .filter((a) => !a.annotations.readOnlyHint)
      .map((a) => a.name)
      .sort(),
    ["create_content_idea", "mark_context_reviewed"],
  );
  const mentions = [...named.matchAll(/\x60(\w+)\x60/g)]
    .map((m) => m[1])
    .filter((n) => n !== "review_confirmed");
  assert.deepEqual(
    [...new Set(mentions)].sort(),
    selected.map((a) => a.name).sort(),
  );
  const review = selected.find(
    (a) => a.name === "mark_context_reviewed",
  ).inputSchema;
  assert.ok(review.required.includes("review_confirmed"));
  assert.equal(review.properties.review_confirmed.const, true);
  assert.match(named, /explicit confirmation[\s\S]*review_confirmed/);
});

test("each distribution has one OAuth audience and matching versions", () => {
  assert.deepEqual(Object.keys(connector), ["wispu"]);
  assert.equal(connector.wispu.url, "https://wispu.app/api/mcp/openai");
  assert.equal(connector.wispu.type, "streamable-http");
  const auth = connector.wispu.extensions["com.openai"].auth;
  assert.equal(auth.type, "oauth");
  assert.deepEqual(auth.client, { mode: "dcr" });
  assert.deepEqual(auth.baseScopes, ["wispu"]);
  for (const key of ["authorizationUrl", "tokenUrl", "registrationUrl"])
    assert.equal(new URL(auth[key]).origin, "https://wispu.app");
  assert.equal(
    json(direct + ".mcp.json").mcpServers.wispu.url,
    "https://wispu.app/api/mcp",
  );
  const version = json(pkg + "plugin.json").version;
  assert.equal(
    version,
    json(".claude-plugin/marketplace.json").plugins[0].version,
  );
  assert.equal(version, json(direct + ".claude-plugin/plugin.json").version);
});

test("all direct commands use the compact contract", () => {
  const commands = readdirSync(
    new URL("../plugins/wispu/commands/", import.meta.url),
  );
  for (const file of [
    "skills/wispu/SKILL.md",
    ...commands.map((c) => "commands/" + c),
  ]) {
    const text = read(direct + file);
    for (const token of [
      "describe",
      "read",
      "write",
      "name",
      "arguments",
      "list_brands",
    ])
      assert.ok(
        text.includes(
          String.fromCharCode(96) + token + String.fromCharCode(96),
        ),
        file + " needs " + token,
      );
    assert.doesNotMatch(
      text,
      /\b(search_tools|describe_tool|call_tool)\b|\/lean\b/,
    );
  }
});
