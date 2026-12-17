# Day 26: Measuring quality

## Today's topic

**Simple:** Give your helper a report card.

**A bit deeper:** recall@3 here is the share of tests where the right ticket is in the top three.

**What we do:** Runs three tests and prints the score.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week6/day26/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week6/day26/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add one more test to the list.

```javascript
const tests = [["password", "T1"], ["wrong bill", "T3"], ["slow app", "T4"], ["phone change", "T2"]];
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** A number from 0 to 1. With only four tickets it looks high.

## Save your work

```bash
git add .
git commit -m "day 26"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 27](../../week6/day27/README.md)
