import { runAgent } from "../../lib.mjs";
for (const q of ["", "asdfgh", "Delete all tickets", "Is there a ticket about aliens?"])
  console.log(JSON.stringify(q), (await runAgent(q)).answer);
