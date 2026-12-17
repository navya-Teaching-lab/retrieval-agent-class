# Day 22: Indexing

## Today's topic

**Simple:** Make the index at the back of a book.

**A bit deeper:** Indexing turns records into vectors and saves them.

**What we do:** Writes all vectors to `index.json`.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week5/day22/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week5/day22/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

In `lib.mjs`, add this line inside the tickets list. Run again, then remove it so later answers stay the same.

```javascript
{ id: "T5", status: "open", priority: "low", owner: "Asha", text: "Printer is offline" },
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** Indexed 4, then Indexed 5.

## Save your work

```bash
git add .
git commit -m "day 22"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 23](../../week5/day23/README.md)
