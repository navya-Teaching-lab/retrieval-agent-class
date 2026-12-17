import { vector, tickets } from "../../lib.mjs";
const db = new Map();
for (const t of tickets) db.set(t.id, { ...t, vector: await vector(t.text) });
console.log(db.size, db.get("T1").vector.length);
