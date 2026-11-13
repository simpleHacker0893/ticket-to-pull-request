#!/usr/bin/env node
// PreToolUse hook: blocks edits to .env files. A rule only asks; this enforces.
// Claude Code passes the tool call as JSON on stdin. Exit code 2 blocks the call
// and sends stderr back to the model.
import { basename } from "node:path";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let filePath = "";
try {
  filePath = JSON.parse(raw)?.tool_input?.file_path ?? "";
} catch {
  process.exit(0); // not JSON we understand: do not block
}

const name = basename(filePath);
const isEnv = name === ".env" || (name.startsWith(".env.") && name !== ".env.example");

if (isEnv) {
  console.error(`Blocked: ${name} holds secrets and must not be edited by the agent. Ask the human to change it.`);
  process.exit(2);
}
process.exit(0);
