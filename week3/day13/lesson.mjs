import { search } from "../../lib.mjs";
console.table(await search({ query: "login", status: "open" }));
