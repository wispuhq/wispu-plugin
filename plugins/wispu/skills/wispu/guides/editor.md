# Editor

A piece holds one topic. Each piece has formats: one per channel and shape (a
LinkedIn text post, an Instagram carousel, a newsletter). Nothing in the
Editor is published until it goes through [Publishing](publishing.md).

## Pieces

- `list_editorial_work(query, idea_id, view)` finds pieces. Use an existing
  piece instead of starting a second one on the same topic.
- `create_editorial_work(title, idea_id, brief_md, assignment)` creates one.
  The brief holds the angle, key points, audience and call to action;
  `assignment` adds a work order (the channels and deliverables to produce).
- `get_editorial_work(work_id)` reads a piece and its revision.
- `update_editorial_work(work_id, expected_revision, title, brief_md, note)`,
  `archive_editorial_work(work_id, expected_revision, note)` and
  `restore_editorial_work(work_id, expected_revision, version_revision, note)`
  change it. `list_editorial_work_versions(work_id)` lists its versions.

## Formats

- `list_editorial_variations(work_id)` lists a piece's formats with their
  revisions and status.
- You write the copy (no credits): read the Brand first (`get_brand_context`,
  `search_brain`), then save each format with
  `create_editorial_variation(work_id, expected_work_revision, content)`.
  `content` holds `channel`, `subformat` and that subformat's fields, in the
  shape `list_editorial_variations` returns: a text post has a body, a
  carousel a caption and slides, a thread a hook and posts. Copy the shape of
  an existing format. If a save is refused, read the error, fix the shape and
  save again.
- Change one: `update_editorial_variation(work_id, variation_id, expected_revision, expected_work_revision, content, note)`
  with the whole format, not only the changed field. A person may have edited
  it in Wispu: read first, and say what you change.
- `set_editorial_variation_status(work_id, variation_id, status)` marks it
  draft or ready; Publish offers ready formats first.
- `archive_editorial_variation(work_id, variation_id, expected_revision, expected_work_revision, note)`,
  `restore_editorial_variation(work_id, variation_id, expected_revision, expected_work_revision, version_revision, note)`
  and `list_editorial_variation_versions(work_id, variation_id)` handle
  versions.

## Wispu writes (spends credits)

`request_editor_ai(request, note)` asks Wispu's AI to draft a new format,
regenerate one, rewrite a field (longer, shorter, line_breaks, simplify,
add_emojis), write a new carousel hook, suggest a title or turn a format into
a writing example. Send the current revisions; for a new format use a new
variation id and revision 0. The person sees the estimated cost and approves
it in Wispu. Use it only when the person asks for Wispu's AI.

Work order results come back here: `list_editorial_assignment_results(work_id)`
lists them, `get_editorial_assignment_result(work_id, result_id)` reads one,
and `apply_editorial_assignment_result(work_id, result_id, mode, expected_work_revision)`
keeps its text (`mode` replace or copy).

## Images and video on a format

- `get_editorial_media(work_id, variation_id)` reads the photos and videos a
  format shows, and `list_editorial_media_versions(work_id, variation_id)`
  lists earlier choices.
- To add a file: `create_editor_upload(work_id, variation_id, kind, label, content_type, size)`,
  PUT the bytes to the link it returns, then
  `confirm_editor_upload(work_id, variation_id, upload_id)`.
  `cancel_editor_upload(work_id, variation_id, upload_id)` drops it. A person
  reviews the upload in Wispu.
- `list_editorial_media_uploads(work_id, variation_id)` lists the approved
  uploads of the post, in any of its formats. Put one on a format with
  `update_editorial_media(work_id, variation_id, expected_revision, expected_media_revision, slots)`,
  using the upload's kind, resource id and version id in a slot.
- `list_editorial_media_files(work_id, variation_id, upload_id, publication_id)`
  returns short-lived links to a format's files: its current media by
  default, one upload with `upload_id`, or what a publication sent with
  `publication_id`.

## Template collections

Collections group the Brand's writing templates; the templates themselves are
managed in Wispu. `list_editorial_collections(view)`,
`get_editorial_collection(collection_id)`,
`create_editorial_collection(title, description)`,
`update_editorial_collection(collection_id, expected_revision, title, description)`,
`archive_editorial_collection(collection_id, expected_revision)`,
`restore_editorial_collection(collection_id, expected_revision)` and
`list_editorial_collection_versions(collection_id)`.
