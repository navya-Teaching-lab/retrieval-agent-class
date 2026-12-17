# Day 13: Filters plus semantic search

## Today's topic

**Simple:** First pick the red balls, then the favourite one.

**A bit deeper:** Apply hard rules such as status first, then rank by meaning.

**What we do:** Searches open tickets about login.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week3/day13/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week3/day13/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Remove the status filter.

```javascript
console.table(await search({ query: "login" }));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** The closed sign in ticket can now appear.

## Save your work

```bash
git add .
git commit -m "day 13"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 14](../../week3/day14/README.md)
