# Day 7: Semantic search

## Today's topic

**Simple:** Search by meaning, not spelling.

**A bit deeper:** The question and tickets become vectors, and the closest three are returned.

**What we do:** Searches for your words, or `can't sign in` if you give none.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week2/day07/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week2/day07/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

No code change. Run: `node week2/day07/lesson.mjs "money problem"`

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** The invoice ticket should rank high.

## Save your work

```bash
git add .
git commit -m "day 7"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 8](../../week2/day08/README.md)
