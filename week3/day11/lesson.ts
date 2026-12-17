type Ticket = { id: string; status: "open" | "closed"; text: string };
const t: Ticket = { id: "T9", status: "open", text: "Printer is offline" };
console.log(t);
