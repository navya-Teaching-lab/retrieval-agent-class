# Day 15: Retrieval on mock data

## Today's topic

**Simple:** Practise with toy data first.

**A bit deeper:** A test has a question and the ticket you expect. It prints PASS or FAIL.

**What we do:** Checks that a password search returns T1.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week3/day15/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week3/day15/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add four checks at the end.

```javascript
for (const [query, id] of [["forgot password", "T1"], ["phone change", "T2"], ["wrong invoice", "T3"], ["slow app", "T4"]]) {
  const r = await search({ query });
  console.log(query, r[0].id === id ? "PASS" : "FAIL");
}
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** PASS lines. A FAIL is a good thing to discuss.

## Save your work

```bash
git add .
git commit -m "day 15"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 16](../../week4/day16/README.md)
