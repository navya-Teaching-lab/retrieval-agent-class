import { pipeline } from "@huggingface/transformers";

export const tickets = [
  { id: "T1", status: "open", priority: "high", owner: "Asha", text: "Password reset link does not work" },
  { id: "T2", status: "closed", priority: "low", owner: "Ravi", text: "Cannot sign in after phone change" },
  { id: "T3", status: "open", priority: "medium", owner: "Meena", text: "Invoice shows the wrong amount" },
  { id: "T4", status: "open", priority: "high", owner: "Ravi", text: "App is very slow on Monday mornings" },
];

let model;
export async function vector(text) {
  model ??= await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  return Array.from((await model(text, { pooling: "mean", normalize: true })).data);
}
export const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);

export async function search({ query, status }) {
  const q = await vector(query);
  const found = [];
  for (const t of tickets.filter((t) => !status || t.status === status))
    found.push({ ...t, score: dot(q, await vector(t.text)) });
  return found.sort((a, b) => b.score - a.score).slice(0, 3);
}

export const count = ({ status, priority } = {}) =>
  tickets.filter((t) => (!status || t.status === status) && (!priority || t.priority === priority)).length;

export async function chat(messages, extra = {}) {
  const res = await fetch(`${process.env.LLM_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.LLM_API_KEY}` },
    body: JSON.stringify({ model: process.env.LLM_MODEL, messages, ...extra }),
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

export const ask = async (prompt, system = "You are a simple, friendly teacher.") =>
  (await chat([{ role: "system", content: system }, { role: "user", content: prompt }])).choices[0].message.content;

export const defineTool = (name, description, properties, required = []) => ({
  type: "function",
  function: { name, description, parameters: { type: "object", properties, required } },
});
const status = { type: "string", enum: ["open", "closed"] };
export const tools = [
  defineTool("search_tickets", "Find tickets by meaning", { query: { type: "string" }, status }, ["query"]),
  defineTool("count_tickets", "Count tickets by status or priority", { status, priority: { type: "string" } }),
];
export const handlers = { search_tickets: search, count_tickets: (a) => ({ count: count(a) }) };

export async function runAgent(question, toolList = tools, run = handlers) {
  const messages = [
    { role: "system", content: "Answer only from tool results and cite ticket ids." },
    { role: "user", content: question },
  ];
  const trace = [];
  for (let step = 0; step < 5; step++) {
    const reply = (await chat(messages, { tools: toolList })).choices[0].message;
    messages.push(reply);
    if (!reply.tool_calls?.length) return { answer: reply.content, trace };
    for (const call of reply.tool_calls) {
      let result;
      try {
        const args = JSON.parse(call.function.arguments);
        trace.push({ tool: call.function.name, args });
        result = await run[call.function.name](args);
      } catch (e) {
        result = { error: e.message };
      }
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  return { answer: "I could not finish in 5 steps.", trace };
}
