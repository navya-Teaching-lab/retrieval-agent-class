# Day 2: REST API basics

## Today's topic

**Simple:** An API is a waiter: you ask, it brings the answer.

**A bit deeper:** A GET request reads data. The status code says what happened: 200 is success, 404 is not found.

**What we do:** Asks GitHub about the Node.js repository and prints the status and description.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week1/day02/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week1/day02/lesson.mjs
   ```

## Your task

Change the address so the repo name is wrong.

```javascript
const res = await fetch("https://api.github.com/repos/nodejs/nodej");
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** First run: 200 and a description. After: 404 and undefined.

## Save your work

```bash
git add .
git commit -m "day 2"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 3](../../week1/day03/README.md)
