# Day 14: Retrieval intent

## Today's topic

**Simple:** Work out what the person really wants.

**A bit deeper:** The model turns a sentence into JSON that code can use.

**What we do:** Converts a question into a query and a status.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week3/day14/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week3/day14/lesson.mjs
   ```

## Your task

Change the first text inside `ask` and try three questions.

```javascript
"Show finished billing complaints"
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** JSON with a query and open, closed or null. If parsing fails, run again.

## Save your work

```bash
git add .
git commit -m "day 14"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 15](../../week3/day15/README.md)
