# Day 20: Agent integration test

## Today's topic

**Simple:** Check all the train pieces run together.

**A bit deeper:** An integration test runs the whole agent and checks the result.

**What we do:** Asks about password reset and checks the answer mentions T1.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week4/day20/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week4/day20/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add a counting test at the end.

```javascript
const c = await runAgent("How many open tickets are there? Reply with a digit.");
assert.ok(c.answer.includes("3"));
console.log("PASS");
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** PASS twice. An AssertionError means the check failed.

## Save your work

```bash
git add .
git commit -m "day 20"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 21](../../week5/day21/README.md)
