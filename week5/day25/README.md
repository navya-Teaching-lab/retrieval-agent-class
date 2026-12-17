# Day 25: Ranking

## Today's topic

**Simple:** Put the best answer on top.

**A bit deeper:** Adding a keyword bonus to the meaning score is a simple hybrid ranking.

**What we do:** Gives password tickets an extra 0.2 and sorts again.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week5/day25/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week5/day25/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Change `0.2` to `0`, then to `1`.

```javascript
const boosted = found.map((t) => ({ ...t, score: t.score + (/password/i.test(t.text) ? 1 : 0) }));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** A large bonus puts the password ticket first.

## Save your work

```bash
git add .
git commit -m "day 25"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 26](../../week6/day26/README.md)
