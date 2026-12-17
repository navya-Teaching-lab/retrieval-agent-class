# Day 4: How agents work

## Today's topic

**Simple:** An agent thinks, uses a tool, looks, then answers.

**A bit deeper:** It is a loop: model, tool call, tool result, model. Your code runs the tool.

**What we do:** Asks about login problems and prints the answer with a trace of tools used.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week1/day04/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week1/day04/lesson.mjs
   ```

## Your task

Print the trace on its own line. Replace the last line.

```javascript
const r = await runAgent("Is there a login problem?");
console.log(r.trace);
console.log(r.answer);
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** A tool name such as search_tickets, then an answer with ticket ids.

## Save your work

```bash
git add .
git commit -m "day 4"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 5](../../week1/day05/README.md)
