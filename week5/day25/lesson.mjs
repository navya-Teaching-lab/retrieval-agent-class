import { search } from "../../lib.mjs";
const found = await search({ query: "password" });
const boosted = found.map((t) => ({ ...t, score: t.score + (/password/i.test(t.text) ? 0.2 : 0) }));
console.table(boosted.sort((a, b) => b.score - a.score));
