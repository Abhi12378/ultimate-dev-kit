---
description: Install the ultimate-dev-kit extras that a plugin cannot install by itself (rtk, codegraph indexing, firecrawl-local, ai-job-search, Claude Desktop MCP)
---

Installing `ultimate-dev-kit` already added its 9 plugin dependencies (including code-review-graph and browser-use), the codegraph, token-savior and browser-use MCP servers, and the session rules. This command adds the extras that need a system install. Work at **user scope**: Claude Code config lives per OS user, so it covers every Claude account signed in on this machine.

Rules:
- Before each tool, read its README to confirm the current commands. Verify each step before moving on.
- Detect the OS. On Windows, point MCP commands at full `.exe` paths.
- Never invent API keys or log in to any account. When a step needs one, ask me or skip it and say so.
- Ask me before each optional step.
- If `uv` fails with `invalid peer certificate: UnknownIssuer`, add `--system-certs`.

Prerequisites (the bundle's MCP servers also need them): Node.js 22+, `uv`, git.

## Extras

1. **rtk** (github.com/rtk-ai/rtk), compresses shell output: Windows `winget install --id rtk-ai.rtk -e --source winget`, else the README install script. Then `rtk init -g --auto-patch`; check with `rtk init -g --show`.
2. **codegraph indexing** (github.com/colbymchenry/codegraph), optional: `npm i -g @colbymchenry/codegraph`, then run `codegraph init` inside each project I want indexed. Do not run `codegraph install`: the bundle already provides its MCP server.
3. **browser-use CLI**, optional (the bundle already has its skills and MCP server): `uv tool install browser-use`. Do not run `browser-use login`.
4. **firecrawl-local** (github.com/firecrawl/firecrawl, `apps/local`), optional: runs scraping on this machine with no API key, but compiles about 330 Rust crates. Needs Rust (Windows: `winget install --id Rustlang.Rustup -e --source winget` plus Visual Studio C++ Build Tools). Then `cargo install firecrawl-local` and `firecrawl-local init --agent claude-code`.
5. **zilliz-context**, optional: only if I have an OpenAI key and a Zilliz Cloud cluster: `claude plugin install zilliz-context@ultimate-dev-kit`. It asks for the keys itself.
6. **ai-job-search** (github.com/ai-job-search-dev/ai-job-search), optional: `git clone --depth 1 https://github.com/ai-job-search-dev/ai-job-search.git ~/ai-job-search` and open Claude Code in that folder (its own `.claude/` loads there). The `ai-job-search@ultimate-dev-kit` plugin adds the same commands everywhere, but they need that project's scripts.

## Claude Desktop Chat tab (optional)

The Chat tab does not load plugins, only MCP servers from `claude_desktop_config.json` (Windows: `%APPDATA%\Claude\` or `%LOCALAPPDATA%\Claude-Data\<profile>\`). Back the file up, then add under `mcpServers`:
- `codegraph`: `npx -y @colbymchenry/codegraph serve --mcp`
- `code-review-graph`: `uvx code-review-graph serve`, env `PYTHONUTF8=1`
- `token-savior`: `uvx --from token-savior-recall[mcp] token-savior`, env `TOKEN_SAVIOR_CLIENT=claude-desktop`, `TOKEN_SAVIOR_PROFILE=optimized`, `PYTHONUTF8=1`
- `browser-use`: `uvx browser-use --cli-mcp`
- `context-mode`: `npm i -g context-mode`, then `node <npm global root>/context-mode/server.mjs`
On Windows use full paths to `npx.cmd`, `uvx.exe` and `node.exe`. Tell me to fully quit and reopen Desktop.

## Verify

`claude plugin list` shows ultimate-dev-kit and its 9 dependencies enabled; `claude mcp list` shows every server `Connected`. Report each item as installed, skipped or failed, with the reason. Tell me to restart Claude Code.
