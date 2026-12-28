---
key: "monitoring"
n: 18
module: "run"
label: "Monitoring: Phoenix, Langfuse, Arize AX"
title: "Monitor AI agents with Phoenix, Langfuse or Arize AX"
goal: "Record every step of every question once, and send it to the tool you like. When an answer is wrong, you can see which step went wrong."
flow: "Record|Each step; Send|OpenTelemetry; See|One trace; Act|Fix and test"
code: ["assistant/observe/trace.py", "assistant/ui/dashboard.html", ".env.example"]
related: ["observability", "agent-evaluation", "data-privacy"]
aliases: ["langfuse", "arize ax", "phoenix", "opentelemetry", "tracing", "dashboard", "llmops", "observability", "metrics"]
sources: [{"title": "Langfuse and OpenTelemetry", "url": "https://langfuse.com/integrations/native/opentelemetry"}, {"title": "Arize AX documentation", "url": "https://arize.com/docs/ax"}, {"title": "Phoenix documentation", "url": "https://arize.com/docs/phoenix"}]
description: "Record every step of every question once, and send it to the tool you like. When an answer is wrong, you can see which step went wrong."
image: "/assets/social/assistant/monitoring.png"
---
## Step 1. Record each step once

```python
with step("Rerank", kind="RERANKER") as s:
    best = await asyncio.to_thread(rerank, question, found)
    s.detail = f"kept {len(best)}, best score {best[0]['score']}" if best else "nothing answers this"
```

From [`assistant/agents/knowledge.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/knowledge.py#L29-L31)

That one line feeds three places: the panel beside the chat, the timing, and the trace.

## Step 2. Read a trace

A trace is the full story of one question, even when it crosses several services.

```text
Chat turn
├─ 1. Check the message
├─ 2. Load the conversation
├─ 3. Understand the intent
├─ 5. Choose the model
├─ 6. Orders agent
│    └─ Look up the order
├─ 6. Knowledge agent
│    ├─ Search by meaning and words
│    ├─ Rerank
│    ├─ Fit the token budget
│    ├─ Write the answer
│    └─ Check it against the sources
├─ 7. Combine the answers
├─ 8. Check the answer
└─ 9. Save and measure
```

## Step 3. Choose where to send it

All three accept OpenTelemetry, so the code is the same. Only the settings in `.env` change, and you can use more than one.

<div class="table" markdown="1">

| Tool | How you get it | Settings |
| --- | --- | --- |
| **Phoenix** | Runs on your computer, and is in our Docker setup | `PHOENIX_URL` |
| **Langfuse** | Run it yourself, or use Langfuse Cloud | `LANGFUSE_URL`, `LANGFUSE_SECRET_KEY`, `LANGFUSE_PROJECT_ID` |
| **Arize AX** | Hosted by Arize, the company that makes Phoenix | `ARIZE_API_KEY`, `ARIZE_SPACE_ID` |

</div>

## Step 4. See your first trace

```bash
cp .env.example .env
```

In `.env`, remove the `#` before `PHOENIX_URL`. Then start everything:

```bash
docker compose --profile monitoring up --build
```

Ask a question, then open `http://localhost:6006`. Sign in with `admin@localhost` and `admin`, and choose your own password.

## Step 5. Watch a few numbers

Open `http://localhost:8000/dashboard`.

<div class="table" markdown="1">

| Number | What a change can mean |
| --- | --- |
| Typical and slowest time | A slow step. Open a slow trace to find it |
| Tokens and cost | Longer prompts, or more hard questions |
| "Not found" answers | A missing document. This is your to-do list |
| Ratings | Which answers to fix first |
| From the cache | How often people ask the same thing |

</div>

## Check yourself

<details markdown="1"><summary>Should traces include what people write?</summary>

Only if you need it and are allowed to. Ours send timings, counts and choices, but not the text. Set `TRACE_TEXT=yes` to include it, then limit who can see it and how long you keep it.

</details>

## Watch out for

Traces that quietly stop arriving. When we first ran Phoenix, it refused our traces because it wanted a key, and the chat kept working as if nothing was wrong. Check that data arrives, not only that you send it.
