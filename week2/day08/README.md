# Day 8: Vector database

## Today's topic

**Simple:** A cupboard that finds the nearest addresses.

**A bit deeper:** A vector database stores id, text, vector and details. Here a `Map` stands in for it.

**What we do:** Stores every ticket with its vector and prints the count and vector length.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. In the Explorer, open `week2/day08/lesson.mjs`.
5. In the terminal, run:

   ```bash
   node week2/day08/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add these lines at the end to update T1.

```javascript
db.set("T1", { ...db.get("T1"), text: "Reset link expired" });
console.log(db.size, db.get("T1").text);
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** The size stays 4. Note that real updates also need a new vector.

## Save your work

```bash
git add .
git commit -m "day 8"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 9](../../week2/day09/README.md)
