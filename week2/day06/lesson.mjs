import { vector, dot } from "../../lib.mjs";
const a = await vector("I cannot log in");
for (const s of ["Password not working", "I like mangoes"]) console.log(s, dot(a, await vector(s)));
