import { search } from "../../lib.mjs";
console.table(await search({ query: process.argv[2] ?? "can't sign in" }));
