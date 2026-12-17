# Day 1: JavaScript refresher

## Today's topic

**Simple:** JavaScript gives the computer instructions.

**A bit deeper:** We use lists and objects to hold data, `filter` to pick items and `map` to take one part from each.

**What we do:** Loads the tickets, keeps the open ones and prints their text.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week1/day01/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week1/day01/lesson.mjs
   ```

## Your task

Replace the last line to print ids of high priority tickets.

```javascript
console.log(tickets.filter((t) => t.priority === "high").map((t) => t.id));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** First run: three ticket texts. After the task: T1 and T4.

## Save your work

```bash
git add .
git commit -m "day 1"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 2](../../week1/day02/README.md)
