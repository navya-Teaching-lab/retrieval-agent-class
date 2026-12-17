# Day 17: LangChain.js

## Today's topic

**Simple:** Ready-made building blocks.

**A bit deeper:** A framework runs the agent loop for you. `zod` describes the tool inputs.

**What we do:** Builds an agent with one counting tool.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week4/day17/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week4/day17/lesson.mjs
   ```

The first run downloads a small embedding model, so it takes longer.

## Your task

Add `search` to the import from lib.mjs, add this tool above `model`, and use `tools: [countTool, searchTool]`. Then ask about login.

```javascript
const searchTool = tool(async (a) => JSON.stringify(await search(a)), {
  name: "search_tickets",
  description: "Find tickets by meaning",
  schema: z.object({ query: z.string() }),
});
```

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** The agent can now answer questions about ticket content.

## Save your work

```bash
git add .
git commit -m "day 17"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 18](../../week4/day18/README.md)
