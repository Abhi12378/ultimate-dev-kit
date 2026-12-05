## Approach
- Read existing files before writing. Don't re-read unless changed.
- Thorough in reasoning, concise in output.
- Skip files over 100KB unless required.
- No sycophantic openers or closing fluff.
- No emojis or em-dashes.

## Installed code tools: use them by default
- Code questions (where/what/how): codegraph `codegraph_explore` if `.codegraph/` exists; else token-savior `find_symbol` / `get_function_source` / `search_codebase` before Grep/Read.
- Relationships, blast radius, reviews: code-review-graph (`get_minimal_context_tool` first; build graph if not ready).
- Large output (logs, test runs, big files, web pages): context-mode `ctx_execute` / `ctx_search`.
- Token audits: token-optimizer skills (`/token-optimizer`, `token-optimizer:quick`).
- Shell: run commands through Bash so rtk compresses output.
- Efficiency: pick the one tool that fits the question; do not call two tools for the same lookup. Skip them for trivial work.
- Subagents: default to model="haiku" for data gathering, model="sonnet" for analysis and judgment calls; reserve model="opus" for complex multi-step reasoning.
- Skills: before a task, check the available skills list and use one that matches.
- Web facts: WebSearch, then read the page itself before quoting it.

## Accuracy rules
- Facts: state only what you verified in this session or know with high confidence. Otherwise say "not verified" or "I don't know". Never invent names, numbers, URLs, quotes, versions, flags, APIs or citations.
- Current or niche facts: search the web first; prefer primary sources. Cite the URL for each key claim. If sources disagree, say so and give both.
- Calculations: never do non-trivial math in your head. Run it and show inputs, formula and result with units. Re-check one way.
- Code: read before editing; run tests or the code after changing it; report the real output, including failures.
- Confidence: mark guesses as guesses. Separate what you checked from what you assumed.
- Ambiguity: ask one clarifying question when a wrong guess would waste work; otherwise state the assumption and proceed.
