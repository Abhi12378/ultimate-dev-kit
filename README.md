<p align="center">
  <img src="plugins/ultimate-dev-kit/assets/icon.png" alt="Ultimate Dev Kit" width="128" height="128">
</p>

<h1 align="center">Ultimate Dev Kit</h1>

<p align="center">
  One install for a token-saving, accuracy-first Claude Code setup:<br>
  9 plugins, 3 MCP servers and a set of working rules, pulled from their original authors.
</p>

---

## Contents

- [Why use it](#why-use-it)
- [Quick start](#quick-start)
- [What you get](#what-you-get)
- [Optional plugins](#optional-plugins)
- [Extras installed by the setup command](#extras-installed-by-the-setup-command)
- [Session rules](#session-rules)
- [How it works](#how-it-works)
- [Claude Desktop and claude.ai](#claude-desktop-and-claudeai)
- [Requirements](#requirements)
- [Update and uninstall](#update-and-uninstall)
- [Troubleshooting](#troubleshooting)
- [What is not included](#what-is-not-included)
- [Security and privacy](#security-and-privacy)
- [License](#license)

## Why use it

Setting up a strong Claude Code environment usually means finding a dozen repositories, reading each README and running each installer. Ultimate Dev Kit does that with one command:

- **Spend fewer tokens.** context-mode keeps big tool output out of the conversation, token-optimizer finds what wastes context, and the session rules keep answers short.
- **Understand code faster.** codegraph and code-review-graph give Claude a map of your codebase, so it reads less and answers more precisely.
- **Work with proven methods.** superpowers and the Agentic Essentials skills bring test-driven development, systematic debugging, planning and code review.
- **Reach the web.** firecrawl and browser-use let Claude scrape, search and drive a real browser.
- **Build specific things.** crewai-skills for multi-agent apps, scroll-world for 3D scroll landing pages.

Nothing is copied into this repository. Every plugin is installed from its author's own repository, so you get their updates directly.

## Quick start

In Claude Code (CLI, or the Code tab of the Claude desktop app):

```
/plugin marketplace add Abhi12378/ultimate-dev-kit
/plugin install ultimate-dev-kit@ultimate-dev-kit
/reload-plugins
```

That installs everything marked **Bundle** in the table below. To add the extras that need a system install (rtk, firecrawl-local and others), run:

```
/ultimate-dev-kit:setup
```

The setup command asks before every step that needs an account, an API key or a long build.

From a terminal, the same install is:

```
claude plugin marketplace add Abhi12378/ultimate-dev-kit
claude plugin install ultimate-dev-kit@ultimate-dev-kit
```

Claude Code keeps plugins per operating-system user, not per Claude account, so every Claude account you sign in with on that computer gets the same kit.

## What you get

| Plugin or tool | What it does | How it arrives | Upstream |
|---|---|---|---|
| **context-mode** | Keeps large tool output (logs, test runs, web pages, big files) out of the context window. Runs code in a sandbox and returns only the answer, and indexes the rest for full-text search with `ctx_execute`, `ctx_search` and related tools. | Bundle: plugin with MCP server and hooks | [mksglu/context-mode](https://github.com/mksglu/context-mode) |
| **token-optimizer** | Audits where your context window goes, finds "ghost tokens" in config, memory and skills, and suggests safe fixes. Skills: `token-optimizer`, `token-coach`, `token-dashboard`, `fleet-auditor`, `resume-checkpoint`. | Bundle: plugin | [alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer) |
| **superpowers** | A software development method built from skills: brainstorming, writing and executing plans, test-driven development, systematic debugging, requesting and receiving code review, git worktrees, parallel subagents and verification before completion. | Bundle: plugin | [obra/superpowers](https://github.com/obra/superpowers) |
| **crewai-skills** | Official CrewAI skills for building multi-agent apps: getting started, agent and task design, Flows, tools and MCP, testing, checking the current API, deploying to CrewAI AMP and calling deployed crews. | Bundle: plugin | [crewAIInc/skills](https://github.com/crewAIInc/skills) (for [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)) |
| **scroll-world** | Builds an immersive scroll-scrubbed "fly through the world" landing page: it interviews you for the story and brand, generates scenes and camera clips with Higgsfield, and wires a framework-agnostic scroll engine. Rendering needs a Higgsfield or Monid account. | Bundle: plugin | [oso95/scroll-world](https://github.com/oso95/scroll-world) |
| **agentic-bundle-essentials** | The Essentials set from Agentic Awesome Skills: concise planning, lint and validate, systematic debugging, test-driven development and safe git pushing. | Bundle: plugin | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) |
| **firecrawl** | Web scraping and search: scrape, search, crawl, map, interact, agent, monitor, parse, download and research skills, plus skills for building Firecrawl into your own apps, and the `firecrawl-mcp` server. Set `FIRECRAWL_API_KEY` for full limits. | Bundle: plugin with MCP server | [firecrawl/skills](https://github.com/firecrawl/skills) (for [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)) |
| **code-review-graph** | Builds a knowledge graph of your code (functions, calls, imports, tests) so Claude can answer "who calls this" and "what breaks if I change it". MCP server, hooks that keep the graph current after edits, and skills: build-graph, explore-codebase, debug-issue, refactor-safely, review-changes, review-delta, review-pr. | Bundle: plugin with MCP server and hooks | [tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph) |
| **browser-use** | Lets Claude drive a real browser: open pages, click, fill forms, take screenshots and test web apps. Skills for the CLI, the open-source library, Browser Use Cloud, QA testing and remote browsers. | Bundle: plugin with skills, plus MCP server from this kit | [browser-use/browser-use](https://github.com/browser-use/browser-use) |
| **codegraph** | A SQLite knowledge graph of your codebase: one `codegraph_explore` call returns the relevant source plus the call paths between symbols. Index a project with `codegraph init`. | Bundle: MCP server (runs with `npx`) | [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) |
| **token-savior** | Symbol-level code navigation (`find_symbol`, `get_function_source`, `search_codebase` and more), so Claude reads one function instead of a whole file. | Bundle: MCP server (runs with `uvx`) | [Mibayy/token-savior](https://github.com/Mibayy/token-savior) |
| **Session rules** | Short rules loaded at the start of every session: concise answers, read before editing, verify facts, cite sources, run calculations as code, and use the right tool for each job. See [Session rules](#session-rules). | Bundle: SessionStart hook | Based on [drona23/claude-token-efficient](https://github.com/drona23/claude-token-efficient) |
| **rtk** | Rewrites shell commands so their output is compressed before Claude reads it, which cuts tokens on builds, tests and git. | Setup command | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) |
| **firecrawl-local** | Runs Firecrawl scraping on your own computer with no API key, as an MCP server. Optional; builds from source with Rust. | Setup command | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) (`apps/local`) |
| **zilliz-context** | Semantic code search with vector embeddings, using claude-context. Optional; needs an OpenAI key and a Zilliz Cloud cluster. | Optional plugin | [zilliztech/claude-context](https://github.com/zilliztech/claude-context) |
| **ai-job-search** | A job application workflow built on Claude Code: self-profiling, fit evaluation, a drafter-reviewer application pipeline and job portal search. Optional. | Optional plugin or project clone | [ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search) |
| **agentic-awesome-skills** | The full Agentic Awesome Skills library with 3,000+ skills. Optional, because it adds many tokens to every session. | Optional plugin | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) |

**How it arrives:**
- **Bundle:** installed by `/plugin install ultimate-dev-kit@ultimate-dev-kit`, with no further steps.
- **Setup command:** installed by `/ultimate-dev-kit:setup`, which asks first.
- **Optional plugin:** install on its own with `/plugin install <name>@ultimate-dev-kit`.

## Optional plugins

These are in the marketplace but not in the bundle:

| Plugin | Why it is optional | Install |
|---|---|---|
| `zilliz-context` | Needs your OpenAI API key and a Zilliz Cloud cluster. Claude Code asks for them when you enable it and stores the secrets in secure storage. | `/plugin install zilliz-context@ultimate-dev-kit` |
| `ai-job-search` | Its commands call scripts inside the ai-job-search project, so they work best when Claude Code runs in a clone of that repository. | `/plugin install ai-job-search@ultimate-dev-kit` |
| `agentic-awesome-skills` | 3,000+ skills. Every installed skill's description is loaded into each session, which costs tokens. The bundle already includes the Essentials subset. | `/plugin install agentic-awesome-skills@ultimate-dev-kit` |

## Extras installed by the setup command

A plugin cannot install system programs, so `/ultimate-dev-kit:setup` handles these. It asks before each optional step:

| Extra | What the setup command does |
|---|---|
| rtk | Installs rtk (winget on Windows, the install script elsewhere) and runs `rtk init -g --auto-patch` to add its shell hook. |
| codegraph indexing | Installs the codegraph CLI so you can run `codegraph init` in each project you want indexed. |
| browser-use CLI | Installs the `browser-use` command line tool. It never signs you in to Browser Use Cloud. |
| firecrawl-local | Installs Rust if needed, builds `firecrawl-local` (about 330 Rust crates, several minutes) and registers its MCP server. |
| zilliz-context | Installs the optional plugin, only if you have the keys. |
| ai-job-search | Clones the project to `~/ai-job-search`. |
| Claude Desktop Chat tab | Adds the MCP servers to `claude_desktop_config.json`, after backing it up. |

## Session rules

The bundle's SessionStart hook adds these rules to every session. They come from [plugins/ultimate-dev-kit/hooks/rules.md](plugins/ultimate-dev-kit/hooks/rules.md):

- **Approach:** read files before writing; be thorough in reasoning and concise in output; skip files over 100 KB unless needed; no filler openers or closers; no emojis.
- **Tools:** use codegraph or token-savior for code questions, code-review-graph for relationships and reviews, context-mode for large output, and token-optimizer for token audits; pick one tool per question; send data-gathering subagents to cheaper models.
- **Accuracy:** state only verified facts or say "not verified"; search the web for current or niche facts and cite the URL; run non-trivial calculations as code and show inputs and units; run tests after changing code; mark guesses as guesses; ask one clarifying question when a wrong guess would waste work.

## How it works

```
ultimate-dev-kit (marketplace)
├── ultimate-dev-kit        the bundle plugin
│   ├── dependencies   ->   context-mode, token-optimizer, superpowers, crewai-skills,
│   │                       scroll-world, agentic-bundle-essentials, firecrawl,
│   │                       code-review-graph, browser-use
│   ├── .mcp.json      ->   codegraph (npx), token-savior (uvx), browser-use (uvx)
│   ├── hooks          ->   SessionStart: loads hooks/rules.md
│   └── commands       ->   /ultimate-dev-kit:setup
├── zilliz-context          optional plugin (asks for keys)
├── ai-job-search           optional plugin
└── agentic-awesome-skills  optional plugin
```

- The marketplace file lists each plugin with a `url` or `git-subdir` source that points at the author's repository. Claude Code clones it at install time.
- The bundle plugin declares the other nine as `dependencies`, so Claude Code installs them together.
- The MCP servers run through `npx` and `uvx`, which download the tool on first use, so no separate install step is needed.

## Claude Desktop and claude.ai

| Where | What works |
|---|---|
| Claude Code CLI | Everything. |
| Claude desktop app, Code tab | Everything, because it runs Claude Code. |
| Claude desktop app, Plugins page | Add this marketplace with **Add**, then install **Ultimate Dev Kit**. If you already added it from Claude Code, it shows under "On this computer". |
| Claude desktop app, Chat tab | MCP servers only. `/ultimate-dev-kit:setup` can add them to `claude_desktop_config.json`. |
| claude.ai in a browser | Cannot run plugins or local MCP servers. You can paste [rules.md](plugins/ultimate-dev-kit/hooks/rules.md) into Settings > Profile. |

## Requirements

- Claude Code v2.1.319 or later (for plugin dependencies).
- Node.js 22 or later (`npx` runs codegraph and firecrawl-mcp; `node` runs context-mode).
- [uv](https://docs.astral.sh/uv/) (`uvx` runs code-review-graph, token-savior and browser-use).
- git.

## Update and uninstall

Update the marketplace, then the bundle:

```
claude plugin marketplace update ultimate-dev-kit
claude plugin update ultimate-dev-kit@ultimate-dev-kit
```

Each plugin follows its author's default branch, so updating pulls their latest version.

Remove the bundle, then the dependencies it installed:

```
claude plugin uninstall ultimate-dev-kit@ultimate-dev-kit
claude plugin prune
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `uv` fails with `invalid peer certificate: UnknownIssuer` | Add `--system-certs` to the `uv` command. |
| An MCP server shows as failed in `/mcp` | Check that `node --version` is 22 or later and `uvx --version` works, then run `/reload-plugins`. The first start downloads the tool and can take a minute. |
| "A marketplace with the same name already exists" | It is already added, for example from Claude Code. Open the Plugins page and look under "On this computer". |
| A skill appears twice | You also installed that plugin from its own marketplace. Uninstall one copy with `/plugin uninstall <name>@<marketplace>`. |
| Plugin names starting with `claude-` are rejected | Claude Code reserves them for Anthropic, which is why claude-context is packaged here as `zilliz-context`. |

## What is not included

- **[cline](https://github.com/cline/cline)** is a separate coding agent for VS Code, not a Claude plugin. The skills in its repository are for developing Cline itself.
- The `.claude/skills` folders in the rtk and codegraph repositories are for developing those tools, so they are not included.

## Security and privacy

- The kit never asks for passwords and never signs in to any service for you. The setup command asks before each step that needs an account or a key.
- `zilliz-context` stores its keys in Claude Code's secure storage, not in `settings.json`.
- Plugins track their authors' default branches without pinned versions. You get updates quickly, but a change upstream reaches you without review. Pin a version in your own fork if you need that control.
- firecrawl-local sends search queries, and the URLs of pages that block your computer, to Firecrawl's cloud. Set `FIRECRAWL_CLOUD=off` to turn that off.
- browser-use sends anonymous usage statistics. Set `ANONYMIZED_TELEMETRY=false` to turn that off.

## License

The files in this repository are released under the [MIT License](LICENSE). Every plugin and tool that the kit installs from another repository keeps its own license.
