# Wispu plugin for Claude, Cursor and ChatGPT

[![CI](https://github.com/wispuhq/wispu-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/wispuhq/wispu-plugin/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/wispuhq/wispu-plugin)](https://github.com/wispuhq/wispu-plugin/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Run your Wispu Brand from your AI assistant. Paste notes, a link or a
question, and the assistant offers two or three next steps ("Save these 3
ideas", "Draft the LinkedIn post", "Show the week") and does the one you pick.
It reads your Brand's Context, results and calendar, saves ideas, drafts and
repurposes content in your Brand voice, and adds photos and videos to your
posts. It publishes or spends credits only when you ask.

## One skill for every request

In Claude Code, type `/wispu` and say what you want in your own words.
If that name is taken, use `/wispu:wispu`. You can also mention Wispu in
a normal message. Examples in the language of your choice:

- `/wispu ¿Qué posts tengo programados esta semana?`
- `/wispu Prepare three LinkedIn ideas from these notes. Keep them in chat.`
- `/wispu What changed last month? Plan next week without scheduling anything.`

The skill discovers allowed operations on demand and opens only the relevant
workflow or module guide. Previous setup, drafting, planning, repurposing,
reporting and publishing commands are now ordinary requests. A draft or
preview never grants permission to publish.

In clients that show MCP Apps, Wispu draws four screens itself: the week
calendar, post metrics, the post preview and the approval card.

## How the connection works

Version 3.1 uses the compact Wispu MCP. Refresh your tools or reconnect if you see an older list.
Ask `learn` for a workflow, `search` for operations, then `describe` for a schema.
Use `read` for queries and `write` for requested changes. Both take an operation
name and its arguments. To start, call `read` with `{"name":"list_brands","arguments":{}}`.
Use the selected Brand's code in subsequent arguments. The four screens also have named tools.

[The ChatGPT and Codex package](plugins/wispu-openai/) is prepared for review.
It uses a separate connection with 16 actions. It can save an idea or record
a completed review. It cannot publish, spend credits or decide approvals.

To build the ChatGPT and Codex review ZIP, run the following from the repository
root. Choose a new output filename. The portable source follows Agent Plugins
1.0. The [OpenAI submission format](https://developers.openai.com/plugins/build/plugins)
adds OAuth discovery settings to the remote server entry at packaging time.

```sh
node --test scripts/*.test.mjs
node scripts/openai-package.mjs wispu-openai-3.1.0.zip
```

## Install

### Claude Code

```
/plugin marketplace add wispuhq/wispu-plugin
/plugin install wispu@wispu
```

The plugin connects to `https://wispu.app/api/mcp`. The first call opens
Wispu in your browser to sign in. If the tools do not show up, run `/mcp`,
choose wispu and Authenticate.

### Cursor

Add the server to `.cursor/mcp.json` (or the global one in Cursor settings):

```json
{
  "mcpServers": {
    "wispu": { "url": "https://wispu.app/api/mcp" }
  }
}
```

Keep the entire `plugins/wispu/skills/wispu` directory together, including
`guides` and `workflows`. Point the agent at its `SKILL.md` so it loads
only the references relevant to the task.

### Claude (web and desktop)

Settings, Connectors, Add custom connector, URL `https://wispu.app/api/mcp`.
Then add `plugins/wispu/skills/wispu` (the skill, guides and workflows) to a
Project, or ask Claude to follow it.

### ChatGPT and Codex

When using the directory package, ask Wispu directly in chat or select the
Wispu skill in the client. It uses the named actions above.

### Direct ChatGPT developer connection

Settings, Connectors (developer mode), Create, URL
`https://wispu.app/api/mcp`, authentication OAuth. Use the compact tools for this direct connection.

## Set up a new Brand

Ask `/wispu Set up my Brand` to see what your Brand needs. The assistant reads
`get_brain_setup` and walks through Context review, the Brand Kit's colours
and fonts, references and style, in that order. It follows the required steps
for your Brand, skips anything that doesn't apply and offers optional style
last, only if you want it.

If there are drafts, you choose which ones Wispu can use. Reviewing them
doesn't start a new generation. The assistant explains pending work and
continues with free steps it can do independently. New paid work needs your
permission. At the end it offers a first post.

Drafting, adapting content and planning a week check the setup too,
and tell you in one line what is missing, without stopping.

## Access and approvals

- The assistant works with your own Wispu login: it sees and does what you
  can in each Brand, and nothing more. A Brand can turn agents off in its
  settings.
- Each Brand chooses in Wispu whether its agents' changes apply at once or
  wait for a person, who decides in Wispu under Approvals. When one
  waits, a reply in the chat is never the approval.
- Publishing, taking a post down and anything that spends credits run only
  when you ask for them in the conversation.
- Manage or revoke the connection in Wispu, Connect your AI
  ([wispu.app/account/connect-ai](https://wispu.app/account/connect-ai)).

## Development

`node scripts/check-tool-names.mjs` checks every tool and argument named in
this README, the skill, its guides and workflows against
`catalog/public-mcp-tools.snapshot.json`, a copy of the public tool list. It
also fails when a public tool is named in no guide, and blocks retired and
non-public names. CI runs it on every push and pull request. When the
public tools change, a pull request updates the catalog copy.

Run `node --test scripts/setup.test.mjs` to check the setup guide against
simulated draft reviews, permissions and pending work.

See [CONTRIBUTING.md](CONTRIBUTING.md) to propose a change and
[CHANGELOG.md](CHANGELOG.md) for what each release changed.

## Support

- Developer docs and API: [wispu.app/docs](https://wispu.app/docs)
- Connecting your AI to Wispu: [wispu.app/developers](https://wispu.app/developers)
- Security issues: report them privately, see [SECURITY.md](SECURITY.md)
