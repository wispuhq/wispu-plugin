// Validate the portable sources separately from the OpenAI-specific OAuth overlay.
// The hosted submission scan is still required for a real release.
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { createHash } = require("node:crypto");
const assert = require("node:assert/strict");
const Ajv = require("ajv/dist/2020").default;
const sources = {
  plugin: "0a4aad95ce337878ad38802ebf0daa3fde76abe3f65400c86bcbb1ec0b3ab883",
  mcp: "6539175bfcdf43085855183e86da40ea94b166547a72b47ae9a0a390516d3acb",
};

async function validate() {
  for (const [kind, digest] of Object.entries(sources)) {
    const url = "https://agent-plugins.org/schemas/1.0.0/" + kind + ".schema.json";
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    assert.ok(response.ok, "Unable to read " + url);
    const body = await response.text();
    assert.equal(createHash("sha256").update(body).digest("hex"), digest, "Review upstream schema changes before updating the pin");
    const schema = JSON.parse(body);
    assert.equal(schema.$id, url);
    const check = new Ajv({ allErrors: true }).compile(schema);
    const source = JSON.parse(readFileSync(join(__dirname, "../plugins/wispu-openai/", kind + ".json"), "utf8"));
    assert.ok(check(source), JSON.stringify(check.errors));
    console.log(kind + ".json matches " + url);
  }
}
validate().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
