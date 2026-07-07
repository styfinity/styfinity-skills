#!/usr/bin/env node
/**
 * Styfinity Skills — SessionStart brief loader.
 *
 * Loads your canonical outreach brief into every Claude Code session automatically,
 * so you never re-explain your ICP, personas, offer, or pains again.
 *
 * It looks for `outreach-brief.md` in your project (CLAUDE_PROJECT_DIR, then cwd).
 * Build that file once with the brief skills (/styfinity:deep-company-analyser,
 * :icp-definer, :persona-definer, :offer-definer, :pain-identifier, etc.).
 *
 * Dependency-free (Node built-ins only). Never blocks the session: on any error or
 * missing file it prints a short note and exits 0.
 */
const fs = require("fs");
const path = require("path");

function emit(additionalContext) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext,
    },
  }));
}

try {
  const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const candidates = [
    path.join(root, "outreach-brief.md"),
    path.join(root, ".styfinity", "outreach-brief.md"),
    path.join(process.cwd(), "outreach-brief.md"),
  ];
  const found = candidates.find((p) => {
    try { return fs.statSync(p).isFile(); } catch { return false; }
  });

  if (!found) {
    emit(
      "Styfinity Skills are active, but no outreach-brief.md was found in this project. " +
      "Build your canonical buyer brief once and it will load into every session automatically. " +
      "Start with /styfinity:deep-company-analyser, then :icp-definer, :persona-definer, " +
      ":offer-definer, and :pain-identifier, and save the result to outreach-brief.md in your project root."
    );
    process.exit(0);
  }

  const brief = fs.readFileSync(found, "utf8").trim();
  emit(
    "## Canonical outreach brief (loaded by Styfinity Skills)\n\n" +
    "This is the single source of truth for every outbound skill this session. " +
    "Use it for ICP, personas, value props, offer, competitors, and pains. Do not re-ask for context it already contains.\n\n" +
    brief
  );
  process.exit(0);
} catch (e) {
  // Never block a session on a hook error.
  emit("Styfinity Skills are active. (Brief loader skipped: " + String(e && e.message || e) + ")");
  process.exit(0);
}
