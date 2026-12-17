# Day 28: Logging and cost

## Today's topic

**Simple:** Keep a diary of time and tokens.

**A bit deeper:** Logs show delay and token use, which affect cost.

**What we do:** Times one reply and prints token usage.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week6/day28/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week6/day28/lesson.mjs
   ```

## Your task

Make the message longer and compare.

```javascript
const r = await chat([{ role: "user", content: "Explain APIs, agents and RAG with one example each" }]);
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** A time and token counts. Some services report usage differently.

## Save your work

```bash
git add .
git commit -m "day 28"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 29](../../week6/day29/README.md)
