# Day 24: Agent reasoning

## Today's topic

**Simple:** A detective collects clues first.

**A bit deeper:** The agent may use more than one step before answering.

**What we do:** Asks for the most urgent open login problem and its owner.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week5/day24/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week5/day24/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Compare every claim with the tickets in `lib.mjs`. No code change.

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** It should point to T1, owned by Asha.

## Save your work

```bash
git add .
git commit -m "day 24"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 25](../../week5/day25/README.md)
