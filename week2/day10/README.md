# Day 10: RAG end to end

## Today's topic

**Simple:** Open book exam: find the page, then answer.

**A bit deeper:** RAG means retrieval augmented generation: search first, then let the model answer from the results.

**What we do:** Finds related tickets and asks the model to answer using only them.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week2/day10/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week2/day10/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Change the question to something the tickets do not cover.

```javascript
const q = "What is on the office lunch menu?";
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** The model should say it does not know.

## Save your work

```bash
git add .
git commit -m "day 10"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 11](../../week3/day11/README.md)
