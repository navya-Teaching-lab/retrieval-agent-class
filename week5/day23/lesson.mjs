import { runAgent, tools, handlers, tickets, defineTool } from "../../lib.mjs";
const get = defineTool("get_ticket", "Get one ticket by its id", { id: { type: "string" } }, ["id"]);
const run = { ...handlers, get_ticket: ({ id }) => tickets.find((t) => t.id === id) ?? { error: "No such id. Search first." } };
console.log(await runAgent("Who owns ticket T3?", [...tools, get], run));
