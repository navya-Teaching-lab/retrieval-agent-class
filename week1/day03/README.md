# Day 3: Introduction to LLMs

## Today's topic

**Simple:** An LLM guesses the next small piece of text.

**A bit deeper:** Text is split into tokens. Temperature controls how varied the answers are.

**What we do:** Asks for a robot name at temperature 0 and then 1.

## Do it in Codespaces

1. Open your repository on github.com.
2. Click **Code**, then **Codespaces**, and open your codespace (or create one).
3. Wait until the terminal stops installing.
4. This day needs the secrets `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` (GitHub **Settings**, **Codespaces**). Restart the codespace after adding them.
5. In the Explorer, open `week1/day03/lesson.mjs`.
6. In the terminal, run:

   ```bash
   node week1/day03/lesson.mjs
   ```

## Your task

Run the same command three times and write down the names. No code change.

Press **Ctrl + S** (Cmd + S on Mac) and run the command again.

**What you should see:** Names usually vary more at temperature 1. Some models reject this setting.

## Save your work

```bash
git add .
git commit -m "day 3"
git push
```

Then refresh github.com to check your change is there. When class ends, stop the codespace.

## Next

[Go to Day 4](../../week1/day04/README.md)
