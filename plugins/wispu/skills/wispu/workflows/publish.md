# Publish

Use the main skill's safety rules. Check unfamiliar operations with `describe`.

1. Find the format: `list_editorial_work(query)`, `get_editorial_work(work_id)`
   and `list_editorial_variations(work_id)`. Keep the piece's, the format's
   and the media revisions.
2. Pick the accounts with `list_editorial_publication_accounts`, and the time
   (`now`, or a date, time and timezone). Ask if either is missing.
3. Show `preview_post(piece_id, variation_id, channel_ids, schedule, options)`.
4. Save with `create_editorial_publication_draft` and check with
   `precheck_editorial_publication`. Stop on any issue and resolve it with the person before continuing.
5. Ask the person to confirm: the exact text, media, accounts and time. Wait
   for a clear yes in this conversation.
6. `request_publication` with the draft and the same revisions.
   - Executed: verify delivery or scheduling before reporting success with
     `list_publications(from, to)`.
   - Pending: give the approval link and stop. When the person says they
     approved it, check with `get_approval(approval_id)`.

Any change to the text, media, options, accounts, timezone or time after step 3 needs a new preview, precheck and confirmation.
