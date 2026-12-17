# Day 5: Calling LLMs from Node.js

## Today's topic

**Simple:** Your program sends a letter to the model and gets a reply.

**A bit deeper:** A system message sets the rules and a user message asks the question. The key stays in a secret.

**What we do:** Sends your question and prints the reply.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week1/day05/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week1/day05/lesson.mjs
   ```

## Your task

Give a second input to `ask` as the rule. Replace the last line.

```javascript
console.log(await ask("What is an API?", "Answer in simple Telugu."));
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** An explanation in Telugu.

## Save your work

```bash
git add .
git commit -m "day 5"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 6](../../week2/day06/README.md)
