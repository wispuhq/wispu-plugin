# Wispu for Claude

Ask Claude about your Wispu Brand in your own language. This plugin includes one
skill and a connection to the Wispu MCP server. It can help you review Brand
context, find drafts, save ideas and compare results. Available actions depend
on the permissions granted to your connection.

## Get started

To install the published version from the Wispu marketplace in Claude Code,
run this command in the chat.

```text
/plugin install wispu --marketplace wispuhq/wispu-plugin
```

If you already installed a private review build, keep that version for testing.

1. Install the plugin in Claude and connect to Wispu. Check that the sign-in
   page is on **wispu.app**. Review the account and access before allowing it.
2. Ask a question in a new conversation. In Claude Code, select the Wispu skill
   from the slash menu. Its full name is `/wispu:wispu`.
3. Choose the Brand if Claude asks. When the goal is unclear, Claude can offer
   options and wait for your choice.

## Try it

- “What’s on my calendar this week?”
- “Show me the saved versions of my latest draft without changing them.”
- “Suggest three ideas from my Brand context. Keep them in chat.”

Claude uses the connected account to read Wispu data. Only request a save
when you want a change. Previewing a post does not publish it. Check the
destination, content, timing and any cost before confirming an external action.
Never paste credentials into a conversation.

[Connection guide](https://wispu.app/docs/mcp) · [Privacy](https://wispu.app/legal/privacy) · [Terms](https://wispu.app/legal/terms)
