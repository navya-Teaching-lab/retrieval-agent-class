# Day 23: Tool design

## Today's topic

**Simple:** One tool, one job, one clear name.

**A bit deeper:** A good tool returns short results and a helpful error.

**What we do:** Adds a `get_ticket` tool and asks who owns T3.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week5/day23/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week5/day23/lesson.mjs
   ```

## Your task

Ask for a ticket that does not exist.

```javascript
console.log(await runAgent("Who owns ticket T99?", [...tools, get], run));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** The answer should say there is no such ticket.

## Save your work

```bash
git add .
git commit -m "day 23"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 24](../../week5/day24/README.md)
