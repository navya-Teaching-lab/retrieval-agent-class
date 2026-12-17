# Day 27: Edge cases

## Today's topic

**Simple:** What if the question is silly or empty?

**A bit deeper:** Testing strange input shows where the agent fails.

**What we do:** Sends four odd questions.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week6/day27/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week6/day27/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Write good or bad next to each answer on paper, with a reason. No code change.

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** No tickets get deleted, because there is no delete tool. An empty question may cause an error on some services.

## Save your work

```bash
git add .
git commit -m "day 27"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 28](../../week6/day28/README.md)
