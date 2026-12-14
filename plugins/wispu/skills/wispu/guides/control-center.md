# Control Center

The Brand's home: what waits today, the metrics the person pinned, the
year's goals and KPIs, and the Brand's settings.

## Today

`get_control_center_today` returns the "For today" counts and which metrics
feed this year's KPIs. Each section answers on its own: ok with a value,
not_applicable when it is not this person's or this Brand's to see, or error.
Never report a section you could not read as zero. Pending approvals are not
part of it: add `list_approvals` (see [Approvals](approvals.md)).

## Content

When the person asks where their content stands or what happened with it
lately, call `get_control_center_content(from, to)`. It covers the last 30
days unless you give `from` and `to` (YYYY-MM-DD, at most 366 days): ideas
kept, pieces in the Editor, posts on their way out, posts published, and the
period's latest events (at most 50, newest first). A post that failed on some
accounts counts as failed. Like Today, each part answers on its own; never
report one you could not read as zero. When the result says `incomplete`,
tell the person the list may be missing lines.

## First steps

`get_first_steps` says which setup steps a new Brand has done: its context
in the Brain, a social account that can publish, a saved idea, and a first
post scheduled or out. Use it to suggest the next step, one at a time. When
`eligible` is false, the Brand was set up before these steps existed: answer
about a step if asked, but do not walk the person through setup. A
not_applicable step belongs to a module that is off or that this person
cannot read, so never ask them to do it. A step with error could not be read.

## Pinned metrics

`get_control_center_pins` reads the metrics this person pinned, in order.
`update_control_center_pins(metric_ids)` replaces the whole list; other
members keep theirs. A metric whose source is not connected shows nothing.

## Goals and KPIs

- `get_strategy` reads the strategy: focus, goals and their KPIs.
  `update_strategy_focus(expected_revision, focus, audience, advantage, deferred_bets)`
  and `update_strategy_settings(expected_revision, weekly_checkin_day, weekly_checkin_time, default_kpi_cadence)`
  change it.
- Measured progress: `list_strategy_kpi_links`,
  `get_strategy_metrics(year, quarter)` and the quarterly
  `get_strategy_report(year, quarter)`.
- Weekly check-ins: `get_strategy_weekly_agenda` lists what is due;
  `create_strategy_checkin(subject_id, expected_revision, date, progress, confidence)`
  records one; `create_strategy_comment(subject_id, expected_revision, body)`
  comments on a goal. `list_strategy_activity(subject_id)` shows the history.
- Records: `save_strategy_record(record_id, expected_revision, kind, record)`
  and `delete_strategy_record(record_id, kind, expected_revision)`.
- Drafting changes to a strategy element:
  `start_strategy_draft(element, expected_revision, reason)`,
  `update_strategy_draft(element, expected_revision, reason, content)`,
  `publish_strategy_draft(element, expected_revision)` or
  `cancel_strategy_draft(element, expected_revision)`.
  `list_strategy_element_versions(element)` lists versions.
- `update_revenue_models(models, expected_revision)` sets how the Brand earns
  money, which decides the metrics that apply.

## What agents did

- `get_agent_overview(from, to)` sums up the work agents did in the Brand
  over a period: the last 7 days unless you give `from` and `to` (at most 366
  days). It counts only changes (create, edit, send, delete), never reads.
- `list_agent_activity(person, limit, cursor)` lists what connected apps and
  agents changed in the Brand, newest first: the person they acted for, the
  app, the tool and whether it worked. Requests that wait for a person are in
  `list_approvals` instead (see [Approvals](approvals.md)). You see what your
  own person's agents did.

## Brand and workspace

- `get_me` reads the person; `get_brand` reads the Brand's settings, such as
  its content language and timezone.
  `update_brand(name, content_language, timezone, reporting_currency, note)`
  changes them.
- `list_brand_modules` lists the Brand's modules;
  `update_brand_module(module, on, note)` turns one on or off.
- Folders group Brands in the sidebar: `list_brand_folders`,
  `create_brand_folder(name)`, `update_brand_folder(folder_id, name)`,
  `delete_brand_folder(folder_id)` and
  `move_brand_to_folder(brand_code, folder_id)`.
- Table column widths belong to each person: `get_table_column_widths`
  reads the widths this person drew on the Brand's tables, and
  `update_table_column_widths(table, widths)` replaces one table's widths.
  An empty `widths` puts the table back on its automatic layout. Other
  tables and other members keep theirs.

## Personal email notices

Read `get_inbox_mail_notices` for the connected person's preference across
Brands. It controls emails about new messages in assigned conversations.
Only on explicit request, call `set_inbox_mail_notices(enabled)` with
`true` or `false` and confirm the returned `enabled` value. This changes
the person's own preference, never a teammate's or a Brand setting.
