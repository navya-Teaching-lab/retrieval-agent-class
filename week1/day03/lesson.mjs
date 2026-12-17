import { chat } from "../../lib.mjs";
for (const temperature of [0, 1]) {
  const r = await chat([{ role: "user", content: "Name a pet robot" }], { temperature });
  console.log(temperature, r.choices[0].message.content);
}
