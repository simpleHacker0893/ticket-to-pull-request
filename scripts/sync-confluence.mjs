#!/usr/bin/env node
// One-way sync: Confluence pages -> markdown files that agents can read.
//
//   npm run sync:confluence               live: needs CONFLUENCE_EMAIL and CONFLUENCE_API_TOKEN
//   npm run sync:confluence -- --fixtures offline: reads docs/confluence/fixtures/<pageId>.json
//   npm run sync:confluence -- --status   report how fresh the mirror is; exit 1 if stale
//
// Confluence is the source of truth for people. docs/confluence/*.md is the copy for agents.
// Never edit the mirrored files by hand: the next sync overwrites them.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import TurndownService from "turndown";
import gfmPlugin from "turndown-plugin-gfm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "docs", "confluence");
const args = new Set(process.argv.slice(2));

const manifest = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
const statePath = join(dir, "sync-state.json");
const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : {};
const baseUrl = (process.env.CONFLUENCE_BASE_URL ?? manifest.site).replace(/\/$/, "");
const today = () => new Date().toISOString().slice(0, 10);
// When this machine last confirmed the mirror against Confluence. Local only (gitignored), so an
// unchanged check does not create a commit.
const lastCheckPath = join(dir, ".last-check");

// ---------- --status ----------
if (args.has("--status")) {
  const limit = manifest.staleAfterDays ?? 7;
  let stale = false;
  const lastCheck = existsSync(lastCheckPath) ? Date.parse(readFileSync(lastCheckPath, "utf8")) : 0;
  for (const source of manifest.sources) {
    const entry = state[source.key];
    const checked = entry ? Math.max(lastCheck, Date.parse(entry.syncedAt)) : null;
    const age = checked ? Math.floor((Date.now() - checked) / 86_400_000) : null;
    const verdict = age === null ? "NEVER SYNCED" : age > limit ? `STALE (${age} days)` : `fresh (${age} days)`;
    if (age === null || age > limit) stale = true;
    console.log(`${source.key.padEnd(24)} v${String(entry?.version ?? "-").padEnd(4)} ${verdict}`);
  }
  process.exit(stale ? 1 : 0);
}

// ---------- fetch ----------
async function fetchPage(pageId) {
  if (args.has("--fixtures")) {
    return JSON.parse(readFileSync(join(dir, "fixtures", `${pageId}.json`), "utf8"));
  }
  const { CONFLUENCE_EMAIL: email, CONFLUENCE_API_TOKEN: token } = process.env;
  if (!email || !token) {
    throw new Error("Set CONFLUENCE_EMAIL and CONFLUENCE_API_TOKEN, or run with --fixtures.");
  }
  const response = await fetch(`${baseUrl}/api/v2/pages/${pageId}?body-format=export_view`, {
    headers: {
      Accept: "application/json",
      Authorization: `Basic ${Buffer.from(`${email}:${token}`).toString("base64")}`,
    },
  });
  if (!response.ok) throw new Error(`Confluence returned ${response.status} for page ${pageId}`);
  return response.json();
}

// ---------- convert ----------
const turndown = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
turndown.use(gfmPlugin.gfm);

function toMarkdown(page) {
  const html = page.body?.export_view?.value ?? page.body?.view?.value ?? page.body?.storage?.value ?? "";
  return turndown.turndown(html).trim();
}

// ---------- sync ----------
const changes = [];
const failures = [];

for (const source of manifest.sources) {
  try {
    const page = await fetchPage(source.pageId);
    const markdown = toMarkdown(page);
    const hash = createHash("sha256").update(markdown).digest("hex").slice(0, 16);
    const previous = state[source.key];
    const version = page.version?.number ?? 0;
    const url = page._links?.webui ? `${baseUrl}${page._links.webui}` : `${baseUrl}/pages/${source.pageId}`;

    if (previous?.hash === hash && previous?.version === version) continue; // still current

    const frontMatter = [
      "---",
      `title: ${JSON.stringify(page.title)}`,
      `source: ${url}`,
      `confluence_page_id: "${source.pageId}"`,
      `confluence_version: ${version}`,
      `updated_upstream: ${page.version?.createdAt ?? "unknown"}`,
      `use: ${source.use}`,
      "---",
      "<!-- Mirrored from Confluence by scripts/sync-confluence.mjs. Do not edit: change the page, then sync. -->",
      "",
    ].join("\n");
    writeFileSync(join(dir, `${source.key}.md`), `${frontMatter}# ${page.title}\n\n${markdown}\n`);

    changes.push({ key: source.key, from: previous?.version ?? null, to: version, feeds: source.feeds });
    state[source.key] = {
      title: page.title,
      url,
      version,
      hash,
      updatedUpstream: page.version?.createdAt ?? null,
      syncedAt: new Date().toISOString(),
    };
  } catch (error) {
    failures.push(`${source.key}: ${error.message}`);
  }
}

writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);

// ---------- docs/DOCS.md: the index agents and people start from ----------
const rows = manifest.sources.map((source) => {
  const entry = state[source.key];
  if (!entry) return `| ${source.key} | not synced yet | | | | |`;
  return [
    "",
    `[${entry.title}](confluence/${source.key}.md)`,
    `[v${entry.version}](${entry.url})`,
    (entry.updatedUpstream ?? "").slice(0, 10),
    source.use,
    source.feeds ? `\`${source.feeds}\`` : "read directly",
    source.readers.join(", "),
    "",
  ].join(" | ").trim();
});
writeFileSync(
  join(root, "docs", "DOCS.md"),
  `<!-- Generated by scripts/sync-confluence.mjs. Do not edit. -->
# Team knowledge (mirrored from Confluence)

Confluence is the source of truth. These files are a read-only copy so agents can use the same
standards, glossary and PRD as the team. To change one, edit the Confluence page, then run
\`npm run sync:confluence\` or \`/sync-confluence\`.

| Document | Confluence | Changed upstream | Kind | Distilled into | Read by |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}

Recent changes are listed in [confluence/CHANGELOG.md](confluence/CHANGELOG.md).
`,
);

// ---------- changelog ----------
if (changes.length) {
  const changelogPath = join(dir, "CHANGELOG.md");
  const header = "# Confluence sync changelog\n\nNewest first. Each entry lists pages whose content changed and the agent context that may need updating.\n";
  const existing = existsSync(changelogPath) ? readFileSync(changelogPath, "utf8").slice(header.length) : "";
  const lines = changes.map((c) => {
    const span = c.from === null ? `first sync at v${c.to}` : `v${c.from} → v${c.to}`;
    const todo = c.feeds ? ` — review \`${c.feeds}\`` : "";
    return `- **${c.key}**: ${span}${todo}`;
  });
  writeFileSync(changelogPath, `${header}\n## ${today()}\n\n${lines.join("\n")}\n${existing}`);
}

// ---------- report ----------
if (changes.length) console.log(`Changed: ${changes.map((c) => c.key).join(", ")}`);
else if (!failures.length) console.log("No changes. The mirror is current.");
const feeds = [...new Set(changes.map((c) => c.feeds).filter(Boolean))];
if (feeds.length) console.log(`Agent context to review: ${feeds.join(", ")}`);
if (failures.length) {
  console.error(`Failed:\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
writeFileSync(lastCheckPath, new Date().toISOString());
