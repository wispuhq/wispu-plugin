import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const guide = read("plugins/wispu/skills/wispu/guides/brain-setup.md");
const workflow = read("plugins/wispu/skills/wispu/workflows/setup.md");
const readme = read("README.md").split("## Set up a new Brand")[1].split("## ")[0];
const rows = new Map(guide.split("\n").filter(line => line.startsWith("| "))
  .map(line => line.split("|").slice(1, 3).map(cell => cell.replaceAll("`", "").trim())));

test("setup describes the four returned steps and no separate logo or story step", () => {
  assert.match(readme, /get_brain_setup.*Context review.*Brand Kit.*references.*style/s);
  assert.match(readme, /required.*skip.*optional style.*last/s);
  assert.doesNotMatch(readme, /logo|story/i);
  assert.match(guide, /context_review.*look.*references.*style/s);
  for (const text of [workflow, guide]) {
    assert.match(text, /never start or retry paid work/i);
    assert.match(text, /never approve/i);
    assert.match(text, /read-only access.*agent_can_finish.*fix.*url/is);
    assert.match(text, /independent, eligible free steps.*get_brain_setup/s);
    assert.doesNotMatch(text, /say why it waits and move on/);
  }
});

// Interpret the guide's decision tables against synthetic steps. This checks
// the published instructions, not live model compliance or the Wispu backend.
function simulate({ waiting, drafts = [], accepted = [], reviewed = false,
  writable = true, agent_can_finish = true, approvalLink }) {
  const actions = [rows.get(waiting)];
  if (!writable || !agent_can_finish) actions.push("show fix and url");
  if (actions[0] === "Review drafts") {
    for (const id of drafts) actions.push("show " + id);
    if (writable && agent_can_finish) {
      for (const id of drafts) {
        const write = rows.get(accepted.includes(id)
          ? "Explicitly accepted draft" : "Rejected or undecided draft");
        if (write !== "None") actions.push(write + " " + id);
      }
      if (!accepted.length) {
        const write = rows.get(reviewed
          ? "No accepted drafts and explicit confirmation of full review"
          : "No accepted drafts and no full review confirmation");
        if (write !== "None") actions.push(write);
      }
    }
  } else if (actions[0] === "Share approval link" && approvalLink) {
    actions.push(approvalLink);
  }
  return actions;
}

const review = { waiting: "drafts_to_review", drafts: ["A", "B"] };
const shown = ["Review drafts", "show A", "show B"];

test("both drafts are shown even alongside a pending approval", () => {
  assert.deepEqual(simulate({ ...review, accepted: ["B"], approvalLink: "pending" }),
    [...shown, "update_context_element B"]);
});

test("no acceptance needs explicit confirmation before recording a full review", () => {
  assert.deepEqual(simulate(review), shown);
  assert.deepEqual(simulate({ ...review, reviewed: true }), [...shown, "mark_context_reviewed"]);
});

for (const restriction of [{ writable: false }, { agent_can_finish: false }]) {
  test("no changes with " + JSON.stringify(restriction), () => {
    for (const accepted of [[], ["A"]]) {
      assert.deepEqual(simulate({ ...review, ...restriction, accepted, reviewed: true }),
        ["Review drafts", "show fix and url", "show A", "show B"]);
    }
  });
}

for (const [waiting, expected] of [
  ["approval_pending", ["Share approval link", "https://example.com/decision"]],
  ["running", ["Explain progress"]],
  ["billing_pending", ["Explain billing"]],
]) {
  test(waiting + " permits no write, charge, generation or approval", () => {
    assert.deepEqual(simulate({ ...review, waiting, accepted: ["A"], reviewed: true,
      approvalLink: "https://example.com/decision" }), expected);
  });
}
