---
description: Set up a Wispu Brand's Brain step by step, so every piece Wispu writes or designs sounds and looks like the Brand.
argument-hint: "[Brand]"
---

# Set up the Brain

Follow the rules of the wispu skill. Use its Brain setup guide for the
details of each step.
Which Brand: $ARGUMENTS

1. Pick the Brand with `list_brands` and read its setup with
   `get_brain_setup`. Tell the person in one line how many required steps
   are done and which one comes next.
2. Work the required todo steps in order, one at a time. Use only the tools
   each step lists. Skip not_applicable steps. A step with `waiting` set is
   already under way: say why it waits and move on. An error step: follow
   its `retry` once; if it fails again, tell the person what its `fix` says.
3. A step whose `agent_can_finish` is false belongs to the person, such as the
   logo upload: tell them what its `fix` says, give them its `url`, and go on
   with the next step.
4. Before a step that spends credits, tell the person what it does and its
   `ceiling_credits`, and start it only on their yes. If it waits for
   approval in Wispu, give them the link and go on with the free steps.
   Never send again a request that is still waiting.
5. Generated Context elements arrive as drafts. Show each one, and mark ready
   only the ones the person accepts.
6. When every step you can do is done, read `get_brain_setup` again and say
   what is left and who does it. Then offer a first piece with
   `/wispu:draft`.

Optional steps (the dark logo, a style of the Brand's own) come last, and
only if the person wants them.
