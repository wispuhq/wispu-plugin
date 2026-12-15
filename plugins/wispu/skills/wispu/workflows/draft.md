# Draft

Use the main skill's safety rules. Check unfamiliar operations with `describe`.

Before you start, read `get_brain_setup` once. If a required step is not
done (todo or error), name the missing steps by their labels in one line
(drafts will sound less like the Brand until they are done) and offer
to help finish setup. Continue with the requested task within the person's permissions.

1. Find the source: a saved idea (`list_content_ideas(search)`), an existing
   piece (`list_editorial_work(query)`), or the text the person gave. Reuse a
   piece on the same topic instead of creating a second one.
2. Only if the person asked to save a new piece, create it with
   `create_editorial_work(title, idea_id, brief_md)`. The brief holds the
   angle, key points, audience and call to action.
3. Use the Brand's `get_brand_context_pack(task)` for this draft's voice,
   messaging and cited facts. Use `list_context_elements(group)` with
   writing-examples when you need a sample.
4. Ask which channels and formats if the person did not say. Suggest one
   LinkedIn text post when helpful.
5. Write each format in chat. Only if asked to save, use
   `create_editorial_variation(work_id, expected_work_revision, content)`.
   This spends no credits. Use `request_editor_ai(request, note)` only when
   the person asks Wispu's AI to write it.
6. Show each format in full, labelled by channel and format. Offer the next
   step: more formats (adapt this draft), adding a photo or video the
   person has to the post, or
   a preview for publishing.

Nothing drafted is published. Never invent facts or results: use a
placeholder such as `[CLIENT RESULT]` and say what is missing.
