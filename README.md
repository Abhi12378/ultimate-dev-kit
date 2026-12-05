# essentials-kit

A Claude Code plugin marketplace that installs a token-saving, accuracy-first setup with one command. Plugins are pulled from their upstream repos at install time. This repo copies none of their code.

## Install

Requires Claude Code v2.1.319 or later, Node.js 22+, `uv` and git.

In Claude Code:

```
/plugin marketplace add Abhi12378/essentials-kit
/plugin install essentials-kit@essentials-kit
```

That one install adds everything marked **auto** below. Then run `/reload-plugins` (or restart Claude Code).

For the extras marked **setup**, run:

```
/essentials-kit:setup
```

It asks before any step that needs an account, an API key or a long build.

Config is per OS user, so every Claude account you sign in with on that machine gets the same setup.

## What you get

| Item | How | Type | Upstream |
|---|---|---|---|
| context-mode | auto | plugin | [mksglu/context-mode](https://github.com/mksglu/context-mode) |
| token-optimizer | auto | plugin | [alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer) |
| superpowers | auto | plugin | [obra/superpowers](https://github.com/obra/superpowers) |
| crewai-skills | auto | plugin | [crewAIInc/skills](https://github.com/crewAIInc/skills) |
| scroll-world | auto | plugin | [oso95/scroll-world](https://github.com/oso95/scroll-world) |
| agentic-bundle-essentials | auto | plugin | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) |
| firecrawl | auto | plugin + MCP | [firecrawl/skills](https://github.com/firecrawl/skills) |
| codegraph | auto | MCP (npx) | [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) |
| code-review-graph | auto | MCP (uvx) | [tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph) |
| token-savior | auto | MCP (uvx) | [Mibayy/token-savior](https://github.com/Mibayy/token-savior) |
| browser-use | auto | MCP (uvx) | [browser-use/browser-use](https://github.com/browser-use/browser-use) |
| claude-token-efficient + accuracy rules | auto | SessionStart hook | [drona23/claude-token-efficient](https://github.com/drona23/claude-token-efficient) |
| rtk | setup | CLI + hook | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) |
| firecrawl-local | setup (optional, Rust build) | MCP | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) |
| claude-context | setup (optional, needs keys) | plugin `zilliz-context` | [zilliztech/claude-context](https://github.com/zilliztech/claude-context) |
| ai-job-search | setup (optional clone) | project | [ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search) |

Each item keeps its own license. Plugin entries track each upstream's default branch, so updates come from the original authors.

Not included: [cline](https://github.com/cline/cline). It is a separate VS Code coding agent, not a Claude plugin.

## Claude Desktop and claude.ai

The Desktop app's Code tab uses Claude Code, so it gets everything above. The Chat tab loads only MCP servers; `/essentials-kit:setup` can add them. claude.ai in the browser cannot run plugins or local MCP servers; paste `plugins/essentials-kit/hooks/rules.md` into Settings > Profile instead.
