import { search, ask } from "../../lib.mjs";
const q = "Why can't users reset passwords?";
const found = await search({ query: q });
console.log(await ask(`Notes: ${JSON.stringify(found)}\nQuestion: ${q}`, "Use only the notes. Cite ids. Say if unknown."));
