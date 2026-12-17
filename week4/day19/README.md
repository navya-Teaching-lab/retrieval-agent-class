# Day 19: Reliability

## Today's topic

**Simple:** Try again, but not forever.

**A bit deeper:** Retries wait and try again, with a limit, and errors are handled.

**What we do:** Fails twice, then succeeds.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week4/day19/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week4/day19/lesson.mjs
   ```

## Your task

Replace the last two lines so it always fails.

```javascript
try {
  await retry(async () => { throw new Error("busy"); });
} catch (e) {
  console.log("Sorry, please try later:", e.message);
}
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** retry 1, retry 2, then the sorry message.

## Save your work

```bash
git add .
git commit -m "day 19"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 20](../../week4/day20/README.md)
