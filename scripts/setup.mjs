#!/usr/bin/env node
// One-command local setup for the agentic starter kit. Safe to re-run.
//   npm run setup               install what is missing, build the code graph, report
//   npm run setup -- --dry-run  only report what it would do
// It never installs Claude Code plugins or signs in to MCP servers: those happen inside
// Claude Code (see docs/INSTALL.md steps 1-3 and 6).
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const dryRun = process.argv.includes("--dry-run");
const root = process.cwd();
const results = [];

function run(cmd) {
  const r = spawnSync(cmd, { shell: true, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  return { ok: r.status === 0, out: `${r.stdout ?? ""}${r.stderr ?? ""}`.trim() };
}

function has(bin) {
  return run(`${bin} --version`).ok;
}

function report(status, name, detail) {
  results.push({ status, name, detail });
}

function ensure(name, bin, installCmd, hint) {
  if (has(bin)) return report("ok", name, run(`${bin} --version`).out.split("\n")[0]);
  if (!installCmd) return report("missing", name, hint);
  if (dryRun) return report("would", name, installCmd);
  const r = run(installCmd);
  if (r.ok && has(bin)) report("ok", name, `installed with: ${installCmd}`);
  else report("missing", name, `${installCmd} failed. ${hint}`);
}

// 1. Prerequisites the kit cannot install for you.
const nodeMajor = Number(process.versions.node.split(".")[0]);
report(nodeMajor >= 20 ? "ok" : "missing", "node", `v${process.versions.node} (needs 20+)`);
ensure("git", "git", null, "Install git.");
const python = ["python3", "python", "py"].find(has);
report(
  python ? "ok" : "missing",
  "python",
  python ? run(`${python} --version`).out : "Needed by ui-ux-pro-max. Install Python 3.10+.",
);
const pyInstaller = has("uv") ? "uv tool install graphifyy" : has("pipx") ? "pipx install graphifyy" : null;
report(pyInstaller ? "ok" : "missing", "uv or pipx", pyInstaller ? pyInstaller.split(" ")[0] : "Needed to install Graphify. Install uv: https://docs.astral.sh/uv/");
ensure("gh", "gh", null, "Optional: GitHub CLI for opening pull requests. https://cli.github.com");

// 2. Tools the kit installs.
ensure("playwright-cli", "playwright-cli", "npm install -g @playwright/cli@latest", "See docs/INSTALL.md step 4.");
ensure("graphify", "graphify", pyInstaller, "See docs/INSTALL.md step 8.");

// 3. Skills that ship in the repo.
for (const skill of ["ship-ticket", "sync-confluence", "api-endpoint", "verify-ui", "diagrams", "graphify", "playwright-cli", "ui-ux-pro-max"]) {
  const found = existsSync(join(root, ".claude", "skills", skill, "SKILL.md"));
  report(found ? "ok" : "missing", `skill ${skill}`, found ? "" : `.claude/skills/${skill}/SKILL.md not found`);
}

// 4. The code graph.
if (!has("graphify")) report("missing", "code graph", "Install graphify, then run: npm run graph");
else if (dryRun) report("would", "code graph", "graphify update .");
else {
  const r = run("graphify update .");
  report(r.ok ? "ok" : "missing", "code graph", r.ok ? "graphify-out/ rebuilt" : r.out.split("\n").slice(-3).join(" "));
}

// 5. Report.
const mark = { ok: "ok     ", would: "would  ", missing: "MISSING" };
console.log(`\nagentic-starter setup${dryRun ? " (dry run)" : ""}\n`);
for (const { status, name, detail } of results) console.log(`  ${mark[status]}  ${name.padEnd(22)} ${detail}`);
console.log(`
Still to do inside Claude Code (this script cannot):
  /plugin            accept the team plugins (mattpocock-skills, ponytail, slack, figma)
  /mcp               sign in to atlassian and miro
  npx playwright install chromium   once, for npm run e2e
Full checklist: docs/INSTALL.md, section "Verify".
`);
process.exit(results.some((r) => r.status === "missing") ? 1 : 0);
