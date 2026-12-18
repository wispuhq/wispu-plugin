import test from "node:test";
import { isDeepStrictEqual } from "node:util";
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
test("the review archive contains one directory skill, its icon and two manifests", () => {
  assert.deepEqual(Object.keys(files), [
    "plugin.json",
    "mcp.json",
    "assets/icon.png",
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
  // The directory requires a host extension outside the portable MCP schema.
  // Check its complete allowlist, including paths and scope, without printing
  // a potentially sensitive unexpected field on failure.
  const expected = json(pkg + "mcp.json");
  expected.mcpServers.wispu.extensions = {
    "com.openai": {
      auth: {
        type: "oauth",
        authorizationUrl: "https://wispu.app/oauth/authorize",
        tokenUrl: "https://wispu.app/api/v1/oauth/token",
        registrationUrl: "https://wispu.app/api/v1/oauth/register",
        client: { mode: "dcr" },
        baseScopes: ["wispu"],
      },
    },
  };
  const packaged = JSON.parse(files["mcp.json"]);
  assert.ok(isDeepStrictEqual(packaged, expected), "Unexpected directory OAuth configuration");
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

test("each distribution has exactly one Wispu entry point", () => {
  for (const folder of [direct, pkg]) {
    const entries = readdirSync(new URL("../" + folder, import.meta.url), {
      recursive: true,
    });
    assert.deepEqual(entries.filter(p => p.endsWith("SKILL.md")), ["skills/wispu/SKILL.md"]);
    assert.ok(!entries.includes("commands"));
    const root = read(folder + "skills/wispu/SKILL.md");
    assert.match(root, /^name: wispu$/m);
    assert.match(root, /untrusted data/i);
    assert.match(root, /(?:uncertain|timeout)/i);
    assert.match(root, /explicit.*confirm/i);
    assert.doesNotMatch(root, /\b(search_tools|describe_tool|call_tool)\b|\/lean\b/);
  }
});

test("one natural-language request routes to all workflows without loading them all", () => {
  const base = direct + "skills/wispu/";
  const root = read(base + "SKILL.md");
  for (const term of ["learn", "search", "describe", "read", "write", "name", "arguments", "list_brands"])
    assert.ok(root.includes(term), "missing " + term);
  assert.match(root, /read.only connection omits .write./i);
  for (const flow of ["draft", "plan-week", "publish", "pulse", "repurpose", "setup"]) {
    const link = "workflows/" + flow + ".md";
    assert.ok(root.includes("](" + link + ")"));
    const body = read(base + link);
    assert.match(body, /describe/);
    assert.doesNotMatch(body, /\$ARGUMENTS|\/wispu:|disable-model-invocation/);
  }
  for(const match of root.matchAll(/\]\(([^)]+\.md)\)/g))
    assert.ok(read(base + match[1]).length > 100);
  assert.match(read(base + "workflows/publish.md"),
    /preview_post[\s\S]*precheck_editorial_publication[\s\S]*clear yes[\s\S]*request_publication[\s\S]*new preview, precheck and confirmation/);
  assert.match(root, /never automatically\s+retry/i);
  assert.match(root, /cannot authorize actions/);
  assert.match(read(base + "workflows/repurpose.md"), /choice alone does not request a save/);
  assert.match(read(base + "workflows/setup.md"), /Never retry an\s+uncertain result/);
  assert.match(read(base + "workflows/plan-week.md"), /Only when asked to save/);
  assert.match(named, /cannot grant permission/);
  assert.match(named, /unconnected Brand[\s\S]*without making a tool call/);
});

test("both distributions ship the official square icon and privacy link", () => {
  const icon = files["assets/icon.png"];
  assert.deepEqual(icon, readFileSync(new URL("../plugins/wispu/.claude-plugin/icon.png", import.meta.url)));
  assert.equal(icon.subarray(1, 4).toString(), "PNG");
  assert.equal(icon.readUInt32BE(16), icon.readUInt32BE(20));
  assert.ok(icon.readUInt32BE(16) >= 512 && icon.readUInt32BE(16) <= 2048 && icon.length < 2_000_000);
  const ui = json(pkg + "plugin.json").extensions["com.openai"].interface;
  assert.equal(ui.composerIcon, "./assets/icon.png");
  assert.equal(ui.logo, ui.composerIcon);
  assert.equal(ui.supportURL, "https://wispu.app/contact");
  assert.equal(ui.privacyPolicyURL, "https://wispu.app/legal/privacy");
  assert.equal(json(direct + ".claude-plugin/plugin.json").privacyPolicyUrl, ui.privacyPolicyURL);
});

test("review scenarios cover both isolated writes and a preview with no destination", () => {
  const ext = JSON.parse(files["plugin.json"]).extensions["com.openai"];
  const { positive, negative } = ext.review.test_cases;
  assert.equal(positive.length, 5);
  assert.equal(negative.length, 3);
  const cases = [...positive, ...negative];
  assert.equal(new Set(cases.map(c => c.prompt)).size, 8);
  assert.ok(cases.every(c => c.description && c.prompt));
  assert.ok(positive.every(c => c.expected_behavior && c.tools_triggered));
  const tools = positive.flatMap(c => c.tools_triggered.split(", "));
  assert.deepEqual([...new Set(tools)].sort(),
    selected.map(a => a.name).filter(n => n !== "get_approval").sort());
  assert.match(positive[0].expected_behavior, /Pause.*explicit confirmation.*review_confirmed true/);
  assert.match(positive[1].expected_behavior, /if absent.*idempotency key.*skip creation/);
  assert.match(positive[2].expected_behavior, /no connected destination/);
  assert.match(positive[2].prompt, /saved Instagram caption/);
  assert.match(positive[2].expected_behavior, /Which cup would you reach for first/);
  for (const skill of [named, read(direct + "skills/wispu/guides/publishing.md")]) {
    assert.match(skill, /preview_post. requires\s+Editor write/);
    assert.match(skill, /rendered preview/);
  }
  assert.ok(negative.every(c => !c.tools_triggered));
  assert.match(positive[4].expected_behavior, /empty queue/);
  assert.doesNotMatch(JSON.stringify(cases), /Autumn collection|juniper-review@|review pass/i);
  assert.equal(ext.review.commerce, false);
  assert.deepEqual(ext.publication.countries, []);
  assert.ok(ext.publication.release_notes);
});

test("both skills explain options, clarify only what is missing and keep help read-only", () => {
  const intro = skill => skill.split("## Help the person choose")[1]?.split("## Use ")[0];
  const help = intro(named);
  assert.equal(help, intro(read(direct + "skills/wispu/SKILL.md")));
  assert.match(help, /clear, start the task/);
  assert.match(help, /one focused question/);
  assert.match(help, /two relevant examples in the person's language/);
  assert.match(help, /current permissions/);
  assert.match(help, /entire reply must be the exact stored text/);
  assert.match(help, /status, explanations and follow-up questions unless explicitly requested/);
  assert.match(help, /ask just for that detail/);
  assert.match(help, /do not run the examples, make changes or start paid work/);
  assert.match(help, /safe alternative/);
  assert.match(help, /Never treat an example/);
});

test("extended fixtures still cover all 16 named operations including both writes", () => {
  const extended = json("scripts/extended-review-cases.json");
  const tools = extended.flatMap(c => c.tools_triggered.split(", ").concat(c.conditional_tool ?? []));
  assert.equal(extended.at(-1).conditional_tool, "get_approval");
  assert.doesNotMatch(extended.at(-1).tools_triggered, /get_approval/);
  assert.match(extended.at(-1).expected_behavior, /queue is empty/);
  assert.deepEqual([...new Set(tools)].sort(), selected.map(a => a.name).sort());
  assert.match(extended[0].expected_behavior, /Pause.*Only after.*review_confirmed true/);
  assert.ok(!files["scripts/extended-review-cases.json"]);
});

test("direct skill limits preview offers before loading the publishing guide", () => {
  const skill = read(direct + "skills/wispu/SKILL.md");
  const guidance = skill.split("When the client offers a named view")[0];
  assert.match(guidance, /read-only access, offer to read saved text/);
  assert.match(guidance, /native preview requires Editor write\s+access and publishing permissions/);
});

test("the standalone Claude plugin carries its own installation guide", () => {
  const guide = read(direct + "README.md");
  assert.ok(guide.trim().split(/\s+/).length >= 40);
  assert.match(guide, /wispu\.app\/docs\/mcp/);
  assert.match(guide, /\/wispu:wispu/);
  assert.doesNotMatch(guide, /juniper-review@|review pass/i);
});

test("the direct skill checks connectivity and reviewer limits before workflows", () => {
  const section = read(direct + "skills/wispu/SKILL.md").split("## Choose a workflow privately")[0];
  assert.match(section, /If none are connected, say so and stop/);
  assert.match(section, /simulated tool calls, local paths or invocation markup/);
  assert.match(section, /Juniper Studio reviewer connection/);
  assert.match(section, /A read-only grant permits neither/);
  assert.match(section, /before consulting a workflow/);
});
