---
key: "run-it"
n: 3
module: "start"
label: "Run it on your laptop"
title: "Run a complete AI assistant on your laptop"
goal: "Get the assistant running with one command and no API key. Then ask four questions and watch every step."
flow: "Get the code|From GitHub; Start|One command; Ask|Four questions; Watch|Every step"
code: ["README.md", "assistant/config.py"]
related: ["ai-agents", "large-language-models"]
aliases: ["install", "setup", "quick start", "github", "uv"]
sources: [{"title": "Install uv", "url": "https://docs.astral.sh/uv/getting-started/installation/"}, {"title": "FastAPI", "url": "https://fastapi.tiangolo.com/"}]
description: "Get the assistant running with one command and no API key. Then ask four questions and watch every step."
image: "/assets/social/assistant/run-it.png"
---
## Step 1. Get the code

You need Python 3.12 or newer and [uv](https://docs.astral.sh/uv/getting-started/installation/), which installs everything else.

```bash
git clone https://github.com/halloshrikant/conversational-ai-assistant
cd conversational-ai-assistant
```

## Step 2. Start it

```bash
uv run uvicorn assistant.api:app
```

The first start downloads two small search models. When you see `Ready`, open `http://localhost:8000`.

## Step 3. Ask four questions

Choose **Asha (customer)** at the top. The panel called "What just happened" shows each step.

<div class="table" markdown="1">

| Ask | What to look for |
| --- | --- |
| Can I send my shoes back? | Search, reranking, and an answer with its source |
| What about headphones? | It remembers you were asking about returns |
| Where is order 1043 and how much is express delivery? | Two agents work at the same time |
| Where is order 1044? | It's Ravi's order, so Asha can't see it |

</div>

Now choose **A guest** and ask about order 1043. The policy stops it.

## Step 4. Know what the demo model does

The demo model has no intelligence. It copies the closest sentences from the best source, which is enough to test everything around it. To use a real model, sign in or set a key, then start with `MODEL=claude`:

```bash
MODEL=claude uv run uvicorn assistant.api:app
```

The [README](https://github.com/halloshrikant/conversational-ai-assistant#use-a-real-model) explains how to sign in. Real models cost money each time you ask.

## Check yourself

<details markdown="1"><summary>Why build with a demo model first?</summary>

It's free, fast, and gives the same answer every time. That makes it easy to test search, permissions and memory before you pay for a real model.

</details>

## Watch out for

Putting your key in the code. Keep it in `.env`, which the project tells Git to ignore.
