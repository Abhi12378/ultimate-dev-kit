# zilliz-context

Semantic code search for Claude Code, using the [claude-context](https://github.com/zilliztech/claude-context) MCP server by Zilliz.

It indexes your codebase as vector embeddings in a Zilliz Cloud (Milvus) cluster, so Claude can find relevant code by meaning, not only by exact text.

## Install

```
/plugin marketplace add Abhi12378/ultimate-dev-kit
/plugin install zilliz-context@ultimate-dev-kit
```

Claude Code asks for three values when you enable it. The two secrets are stored in secure storage, not in `settings.json`:

| Setting | Where to get it |
|---|---|
| OpenAI API key | platform.openai.com, used to create the embeddings |
| Zilliz Cloud endpoint | the public endpoint of your Zilliz Cloud cluster |
| Zilliz Cloud token | an API key for that cluster |

Needs Node.js 22 or later. The server runs with `npx -y @zilliz/claude-context-mcp@latest`.

This plugin is optional and is not part of the Ultimate Dev Kit bundle, because it needs paid API keys.

## License

The plugin files are MIT licensed. claude-context itself keeps its own license.
