---
description: Set up a Wispu Brand's Brain step by step, so every piece Wispu writes or designs sounds and looks like the Brand.
argument-hint: "[Brand]"
---

# Set up the Brain

Use `describe` to check each operation, then `read` or `write` with `name`
and `arguments`.

Start with `list_brands` through `read`.

Follow the rules of the wispu skill. Use its Brain setup guide for the
details of each step.
Which Brand: $ARGUMENTS

1. Pick the Brand with `list_brands` and read its setup with
   `get_brain_setup`. Tell the person in one line how many required steps
   are done and which one comes next.
2. Check permissions first. With read-only access or `agent_can_finish`
   false, explain `fix`, share `url` when present and make no changes to that
   step. Follow the Brain setup guide's waiting rules.
   Skip done and `not_applicable` steps. While any step has `waiting` set,
   never start or retry paid work, including generation.
   - For `drafts_to_review`, show all accessible drafts for explicit review,
     even if another request is pending. With write access, mark only the
     drafts the person accepts. If none are accepted, use
     `mark_context_reviewed` only with write access and after
     explicit confirmation that they reviewed everything. Pass `review_confirmed` as true to `mark_context_reviewed` only then. Never infer consent.
   - For `approval_pending`, `running` or `billing_pending`, explain the wait.
     Share the approval link when available. Never approve or resubmit.
     Continue only independent, eligible free steps. Read `get_brain_setup`
     again after progress or a reported decision.
3. Work through required steps in order, using only their listed tools.
   For an error, follow an allowed `retry` once. If it fails, explain `fix`.
   Before any paid call, including a retry, explain its `ceiling_credits`
   and wait for an explicit yes. An approval in Wispu is a separate decision.
4. Offer optional style last if applicable. Read `get_brain_setup` again,
   explain who can finish what remains and offer a first `/wispu:draft`.
