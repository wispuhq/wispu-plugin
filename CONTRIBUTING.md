# Contributing

Thanks for helping improve the Wispu plugin. This repository holds the
`wispu` skill, its module guides, the on-demand workflows and a copy of the public tool
catalog. The tools themselves run in Wispu; this repository only teaches an
assistant how to use them.

## Before you open a pull request

1. Open an issue first for anything larger than a typo, so we can agree on
   the change before you write it.
2. Name only tools and arguments that exist in
   `catalog/public-mcp-tools.snapshot.json`. Never edit that file by hand: a
   pull request from Wispu updates it whenever the public tools change.
3. Run the check locally (Node 22 or later):

   ```
   node scripts/check-tool-names.mjs
   ```

   It fails when a guide names a tool or argument that does not exist, when a
   public tool is named in no guide, or when a retired or non-public name
   appears.

## Writing guides

- Write for an assistant, in plain English: say what a tool is for, what to
  pass, and when to stop and ask the person.
- Wrap every tool, argument and field in backticks, exactly as the catalog
  spells it.
- Anything that publishes, spends credits or waits for an approval must say
  so, and must run only when the person asks.
- Keep one module per guide, and link to another guide instead of repeating
  it.

## Pull requests

- One change per pull request, with a title that says what changes for the
  person using the plugin.
- `main` is protected: changes land by squash merge after the `tool-names`
  check passes, and the branch is deleted on merge.
- Releases follow [semantic versioning](https://semver.org). The version in
  `.claude-plugin/marketplace.json` and `plugins/wispu/.claude-plugin/plugin.json`
  changes together, with an entry in [CHANGELOG.md](CHANGELOG.md).

## Reporting a security issue

Do not open a public issue. See [SECURITY.md](SECURITY.md).
