# 6 week course

| Day | Topic |
|---|---|
| [1](week1/day01/README.md) | JavaScript refresher |
| [2](week1/day02/README.md) | REST API basics |
| [3](week1/day03/README.md) | Intro to LLMs |
| [4](week1/day04/README.md) | How agents work |
| [5](week1/day05/README.md) | Calling LLMs from Node.js |
| [6](week2/day06/README.md) | Text as vectors |
| [7](week2/day07/README.md) | Semantic search |
| [8](week2/day08/README.md) | Vector database |
| [9](week2/day09/README.md) | Chunking |
| [10](week2/day10/README.md) | RAG end to end |
| [11](week3/day11/README.md) | Data schema |
| [12](week3/day12/README.md) | Querying structured data |
| [13](week3/day13/README.md) | Filters plus semantic search |
| [14](week3/day14/README.md) | Retrieval intent |
| [15](week3/day15/README.md) | Retrieval on mock data |
| [16](week4/day16/README.md) | Tool calling |
| [17](week4/day17/README.md) | LangChain.js |
| [18](week4/day18/README.md) | Tool routing |
| [19](week4/day19/README.md) | Reliability |
| [20](week4/day20/README.md) | Agent integration test |
| [21](week5/day21/README.md) | Connect to the sandbox |
| [22](week5/day22/README.md) | Indexing |
| [23](week5/day23/README.md) | Tool design |
| [24](week5/day24/README.md) | Agent reasoning |
| [25](week5/day25/README.md) | Ranking |
| [26](week6/day26/README.md) | Measuring quality |
| [27](week6/day27/README.md) | Edge cases |
| [28](week6/day28/README.md) | Logging and cost |
| [29](week6/day29/README.md) | Documentation |
| [30](week6/day30/README.md) | Mock review and Q&A |

Before day 3,we need to add  add Codespaces secrets: LLM_BASE_URL, LLM_API_KEY, LLM_MODEL.

# Model setup: get your three secrets

Your code needs three values. All three must come from the **same** source.

| Name | What it means |
|---|---|
| `LLM_BASE_URL` | The address of the model service |
| `LLM_API_KEY` | Your private password for it |
| `LLM_MODEL` | Which model to use |

## Five sources with free access

Checked in December 2026. Names and limits change, so check the site before class.

| Source | Get your key at | `LLM_BASE_URL` | `LLM_MODEL` |
|---|---|---|---|
| Google Gemini | https://aistudio.google.com | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` |
| Groq | https://console.groq.com/keys | `https://api.groq.com/openai/v1` | `openai/gpt-oss-120b` |
| OpenRouter | https://openrouter.ai | `https://openrouter.ai/api/v1` | `google/gemma-4-31b-it:free` |
| NVIDIA | https://build.nvidia.com | `https://integrate.api.nvidia.com/v1` | `nvidia/nemotron-3-super-120b-a12b` |
| Cloudflare | https://dash.cloudflare.com | `https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/ai/v1` | `@cf/openai/gpt-oss-120b` |

For Cloudflare, create a token with Workers AI permission and put your own account ID in the address.

## Free limits

- Groq: about 30 requests a minute and 1,000 a day, with a small token limit per minute.
- OpenRouter: 20 requests a minute and 50 a day without bought credits.
- Cloudflare: 10,000 Neurons (its usage unit) a day.
- Gemini and NVIDIA: see the limits in your account.

## Add them in GitHub

1. Click your photo, then **Settings**, then **Codespaces**.
2. Click **New secret** and add `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` one at a time.
3. Give each one access to `retrieval-agent-class`.
4. Stop the Codespace and start it again.

## Test

```bash
node week1/day05/lesson.mjs "What is an API?"
```

## If something goes wrong

| You see | Check |
|---|---|
| 401 | The key |
| 404 | The address or model name |
| 429 | You hit the limit. Wait and try again |

## Stay safe

- Never put a key in code, chat or a screen share.
- Each student should use their own key.
- Use only made-up data. Some free services may use what you send to improve their products.

## Save your work

```bash
git add .
git commit -m "add model setup guide"
git push
```

