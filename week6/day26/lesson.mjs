import { search } from "../../lib.mjs";
const tests = [["password", "T1"], ["wrong bill", "T3"], ["slow app", "T4"]];
let hits = 0;
for (const [query, id] of tests) if ((await search({ query })).some((t) => t.id === id)) hits++;
console.log("recall@3", hits / tests.length);
