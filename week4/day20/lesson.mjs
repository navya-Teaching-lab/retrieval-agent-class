import assert from "node:assert";
import { runAgent } from "../../lib.mjs";
const r = await runAgent("Which open ticket is about password reset?");
assert.ok(r.trace.length > 0 && r.answer.includes("T1"));
console.log("PASS");
