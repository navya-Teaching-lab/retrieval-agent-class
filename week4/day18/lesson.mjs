import { runAgent } from "../../lib.mjs";
for (const q of ["How many tickets are closed?", "Anything about billing?"])
  console.log(q, (await runAgent(q)).trace.map((t) => t.tool));
