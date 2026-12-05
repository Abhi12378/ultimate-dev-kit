// Prints rules.md to stdout; Claude Code adds SessionStart stdout to the session context.
process.stdout.write(require("fs").readFileSync(require("path").join(__dirname, "rules.md"), "utf8"));
