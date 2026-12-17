# Day 16: Tool calling

## Today's topic

**Simple:** The helper asks for a tool and your code runs it.

**A bit deeper:** Each tool has a name, a description and inputs. The model chooses, your code executes.

**What we do:** Asks how many open high priority tickets exist.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week4/day16/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week4/day16/lesson.mjs
   ```

## Your task

Print only the trace to read the inputs.

```javascript
const r = await runAgent("How many open high priority tickets are there?");
console.log(r.trace, r.answer);
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** count_tickets with open and high, and the answer 2.

## Save your work

```bash
git add .
git commit -m "day 16"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 17](../../week4/day17/README.md)
