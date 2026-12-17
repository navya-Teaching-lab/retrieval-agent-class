import { ask } from "../../lib.mjs";
const out = await ask("Any login trouble still pending?", 'Return only JSON: {"query": string, "status": "open" or "closed" or null}');
console.log(JSON.parse(out.replace(/```json|```/g, "")));
