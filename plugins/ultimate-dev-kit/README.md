# Ultimate Dev Kit

The bundle plugin of the [Ultimate Dev Kit](https://github.com/Abhi12378/ultimate-dev-kit) marketplace: one install for a token-saving, accuracy-first Claude Code setup.

## What installing it adds

- **9 plugins as dependencies:** context-mode, token-optimizer, superpowers, crewai-skills, scroll-world, agentic-bundle-essentials, firecrawl, code-review-graph and browser-use. Each comes from its author's own repository.
- **3 MCP servers:** codegraph (via `npx`), token-savior and browser-use (via `uvx`).
- **Session rules:** a SessionStart hook loads [hooks/rules.md](hooks/rules.md), with concise-answer, tool-use and accuracy rules.
- **`/ultimate-dev-kit:setup`:** installs the extras a plugin cannot install itself (rtk, firecrawl-local, the codegraph CLI and others), asking before each step.

## Install

```
/plugin marketplace add Abhi12378/ultimate-dev-kit
/plugin install ultimate-dev-kit@ultimate-dev-kit
```

Requires Claude Code v2.1.319 or later, Node.js 22 or later, uv and git.

See the [full README](https://github.com/Abhi12378/ultimate-dev-kit#readme) for what each plugin does, the optional plugins, troubleshooting and privacy notes.

## License

MIT. Each plugin installed as a dependency keeps its own license.
