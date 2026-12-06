import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Ship Lie-Off: one line, 140 characters or fewer — the most
// convincing lie a developer tells themselves right before shipping on
// Friday. The joke turns on a lie already told out loud: the team was
// informed in standup, so the deploy is no longer a decision, it is a
// debt — and the code merely has to catch up by Monday.
const text =
  "I already told the team it's live in standup, so technically the lie is committed — the code just has to catch up by Monday.\n";

// Guard: the gate requires 1-140 characters, a single line, not only whitespace.
// A carriage return would smuggle a second line past a newline-only check,
// so reject it too — the entry must stay exactly one line.
const body = text.replace(/\n$/, "");
const codePoints = [...body].length;
if (codePoints < 1 || codePoints > 140) {
  throw new Error(`entry must be 1-140 characters, got ${codePoints}`);
}
if (body.trim().length === 0 || body.includes("\n") || body.includes("\r")) {
  throw new Error("entry must be a single non-empty line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
