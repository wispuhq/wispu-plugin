# Changelog

All notable changes to the Wispu plugin. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[semantic versioning](https://semver.org).

## [3.1.0] - Unreleased

- Start with `/wispu` and a request. The six separate commands moved into
  the skill as on-demand workflows. Keep publication preview and confirmation.
- Mark untrusted material as data, refresh stale catalogs and verify uncertain
  changes before continuing. Keep the directory's 16-action limit.
- Include the Wispu icon, privacy policy and directory checks.

## [3.0.0] - 2026-12-15

### Changed

- Uses Wispu MCP 2.0. Refresh the tools on your existing connection or reconnect.
- Separates reading and making changes. Context review now requires explicit confirmation.
- Adds a separate review package for ChatGPT and Codex with 16 named actions.
  Its only changes are saving an idea and recording a completed review.

## [2.5.0] - 2026-12-13

### Added

- Read the Brand context pack before writing. Record Context reviews,
  reconcile expired tasks and manage personal Inbox email notices on request.
  The guides now cover 161 public tools.

### Fixed

- Setup shows drafts for review while other requests wait. It respects
  read-only access and avoids repeating paid work.

## [2.4.0] - 2026-12-09

### Added

- `/wispu:setup`: sets up a new Brand's Brain step by step, then offers a
  first post.
- `/wispu:draft`, `/wispu:repurpose` and `/wispu:plan-week` say in one line
  which Brain setup steps are missing, without stopping.
- README: how to set up a new Brand.

### Changed

- Brain setup guide: work that spends credits starts on the person's yes,
  and waits in Wispu only when the Brand turned on approvals.

## [2.3.0] - 2026-12-02

### Added

- Brand Kit and images guide: read and update the Brand Kit, list uploaded
  images.
- Editor: add your own photos and videos to a post, and use template
  collections.
- Context: search across Context, Ideas and Editor pieces.

### Changed

- The plugin now covers exactly the 156 tools every Wispu customer has.
- README: works in Claude, Cursor and ChatGPT; approvals happen on the
  Brand's Home in Wispu; the Connect your AI link points to the current page.
- Idea and piece briefs document the Markdown Wispu supports.

### Removed

- Guides for modules that are not open to every customer yet.

## [2.2.0] - 2026-12-01

### Added

- A guide for every public tool, checked in CI against the Wispu catalog.

[2.5.0]: https://github.com/wispuhq/wispu-plugin/releases/tag/v2.5.0
[2.4.0]: https://github.com/wispuhq/wispu-plugin/releases/tag/v2.4.0
[2.3.0]: https://github.com/wispuhq/wispu-plugin/releases/tag/v2.3.0
[2.2.0]: https://github.com/wispuhq/wispu-plugin/releases/tag/v2.2.0
