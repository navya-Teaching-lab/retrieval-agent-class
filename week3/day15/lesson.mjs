import { search } from "../../lib.mjs";
const found = await search({ query: "password", status: "open" });
console.log(found[0].id === "T1" ? "PASS" : "FAIL");
