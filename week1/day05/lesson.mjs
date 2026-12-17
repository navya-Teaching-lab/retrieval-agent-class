import { ask } from "../../lib.mjs";
console.log(await ask(process.argv[2] ?? "What is an API?"));
