# Day 12: Querying structured data

## Today's topic

**Simple:** Exact questions get exact answers.

**A bit deeper:** Structured queries filter by fields, so the result is exact.

**What we do:** Counts open, high priority tickets.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week3/day12/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week3/day12/lesson.mjs
   ```

## Your task

Add two more counts at the end.

```javascript
console.log(count({ status: "closed" }));
console.log(count({ priority: "high" }));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** 2, then 1 and 2.

## Save your work

```bash
git add .
git commit -m "day 12"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 13](../../week3/day13/README.md)
