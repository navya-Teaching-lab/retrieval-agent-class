import { tickets } from "../../lib.mjs";
const { PLATFORM_URL, PLATFORM_TOKEN } = process.env;
const data = PLATFORM_URL
  ? await (await fetch(PLATFORM_URL, { headers: { Authorization: `Bearer ${PLATFORM_TOKEN}` } })).json()
  : tickets;
console.log(data);
