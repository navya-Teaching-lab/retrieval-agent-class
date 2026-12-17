# Day 6: Text as vectors

## Today's topic

**Simple:** Each sentence gets an address on a meaning map.

**A bit deeper:** An embedding is a list of numbers. A higher dot product means closer meaning.

**What we do:** Compares one sentence with two others and prints scores.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week2/day06/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week2/day06/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add one more sentence to the list.

```javascript
for (const s of ["Password not working", "I like mangoes", "I am unable to sign in"]) console.log(s, dot(a, await vector(s)));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** Login sentences should score above the mango sentence.

## Save your work

```bash
git add .
git commit -m "day 6"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 7](../../week2/day07/README.md)
