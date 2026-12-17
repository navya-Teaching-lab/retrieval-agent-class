import { writeFile } from "node:fs/promises";
import { vector, tickets } from "../../lib.mjs";
const index = [];
for (const t of tickets) index.push({ ...t, vector: await vector(t.text) });
await writeFile("index.json", JSON.stringify(index));
console.log("Indexed", index.length);
