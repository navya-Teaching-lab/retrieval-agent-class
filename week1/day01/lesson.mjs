import { tickets } from "../../lib.mjs";
console.log(tickets.filter((t) => t.status === "open").map((t) => t.text));
