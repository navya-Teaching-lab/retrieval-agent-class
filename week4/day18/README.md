# Day 18: Tool routing

## Today's topic

**Simple:** Hammer for nails, scissors for paper.

**A bit deeper:** Clear descriptions help the model choose the right tool.

**What we do:** Asks two questions and prints the tools chosen.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week4/day18/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week4/day18/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add a tricky question to the list.

```javascript
for (const q of ["How many tickets are closed?", "Anything about billing?", "How many login problems are there?"])
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** Counting and search tools. The tricky one may surprise you.

## Save your work

```bash
git add .
git commit -m "day 18"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 19](../../week4/day19/README.md)
