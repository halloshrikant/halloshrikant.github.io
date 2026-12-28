---
key: "run-with-docker"
n: 20
module: "run"
label: "Run everything with Docker"
title: "Run the full AI stack with Docker Compose"
goal: "Start the app, the agents, Postgres, Redis, OPA and Phoenix with one command. Then plan what to change before real users arrive."
flow: "Settings|Copy one file; Start|One command; Test|The same tests; Prepare|For real users"
code: ["compose.yaml", "Dockerfile", ".env.example"]
related: ["observability", "ai-governance"]
aliases: ["docker", "compose", "deploy", "production", "kubernetes", "cloud run", "infrastructure"]
sources: [{"title": "Docker Compose", "url": "https://docs.docker.com/compose/"}, {"title": "Phoenix with Docker", "url": "https://arize.com/docs/phoenix/self-hosting"}]
description: "Start the app, the agents, Postgres, Redis, OPA and Phoenix with one command. Then plan what to change before real users arrive."
image: "/assets/social/assistant/run-with-docker.png"
---
## Step 1. See what runs

<div class="table" markdown="1">

| Service | Job | On your laptop without Docker |
| --- | --- | --- |
| `app` | API and chat screen | The same |
| `agents` | The three agents, called over A2A | Inside the app |
| `postgres` | Chats, documents and vectors | SQLite |
| `redis` | Active chats, saved answers, token limits | Memory |
| `opa` | The policy | The same rules in Python |
| `phoenix` | Traces | Off |

</div>

## Step 2. Start it

```bash
cp .env.example .env
```

```bash
docker compose --profile monitoring up --build
```

Open `http://localhost:8000`. Nothing in the code changes, only the addresses:

```yaml
DATABASE_URL: postgresql://assistant:assistant@postgres/assistant
REDIS_URL: redis://redis:6379
OPA_URL: http://opa:8181
AGENTS_URL: http://agents:8100
```

From [`compose.yaml`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/compose.yaml#L11-L14)

## Step 3. Run the same tests against it

```bash
CHAT_TEST_URL=http://localhost:8000 uv run pytest tests/test_api.py
```

These tests ask questions through the API, like the screen does. They passed both on a laptop and in Docker.

## Step 4. Prepare for real users

1. **Sign-in:** connect your identity provider.
2. **Secrets:** replace every `change-me` value and the database password, and keep them in a secret manager.
3. **Network:** use HTTPS, and only make `app` public.
4. **Data:** back up Postgres, and delete old chats on time.
5. **Real systems:** connect the orders agent to your order service.
6. **Release:** run the tests and evaluations on every change, and keep the last version ready.

## Step 5. Make it yours

Change one thing at a time: your documents, then your intents, then your agents. Run the evaluation after each one.

## Check yourself

<details markdown="1"><summary>Redis stops. Should the chat keep working?</summary>

It's your decision. Ours stops with a polite message, because without Redis it can't check the token limits. If answering matters more than the limit, let it continue, and send an alert.

</details>

## Watch out for

Calling this "production ready". It has the right parts in the right places, but your own sign-in, data and load tests must come first.
