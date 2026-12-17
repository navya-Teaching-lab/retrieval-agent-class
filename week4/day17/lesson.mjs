import { createAgent, tool } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import * as z from "zod";
import { count } from "../../lib.mjs";
const countTool = tool((a) => String(count(a)), {
  name: "count_tickets",
  description: "Count tickets by status",
  schema: z.object({ status: z.enum(["open", "closed"]) }),
});
const model = new ChatOpenAI({
  model: process.env.LLM_MODEL,
  apiKey: process.env.LLM_API_KEY,
  configuration: { baseURL: process.env.LLM_BASE_URL },
});
const agent = createAgent({ model, tools: [countTool] });
const out = await agent.invoke({ messages: [{ role: "user", content: "How many open tickets?" }] });
console.log(out.messages.at(-1).content);
