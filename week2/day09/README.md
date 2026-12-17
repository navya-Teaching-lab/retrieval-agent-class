# Day 9: Chunking

## Today's topic

**Simple:** Tear long text into bite pieces.

**A bit deeper:** Long text is split into overlapping parts so search can find the right bit.

**What we do:** Cuts a help note into chunks of 12 words that share 3 words.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week2/day09/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week2/day09/lesson.mjs
   ```

## Your task

Change `size = 12` to `size = 6`, run, then try 20.

```javascript
const chunk = (text, size = 6, overlap = 3) => {
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** Smaller size gives more chunks.

## Save your work

```bash
git add .
git commit -m "day 9"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 10](../../week2/day10/README.md)
