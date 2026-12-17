import { chat } from "../../lib.mjs";
console.time("reply");
const r = await chat([{ role: "user", content: "Say hello" }]);
console.timeEnd("reply");
console.log(r.usage);
