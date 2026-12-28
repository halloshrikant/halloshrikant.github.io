---
key: "deploy"
n: 18
module: "production"
label: "Deploy and watch"
title: "How to deploy an agent and keep it healthy"
goal: "Package it, keep secrets out of the code, release to a few people first, and watch quality, speed and cost."
flow: "Package|In a container; Small group|A few real users; Everyone|When the numbers hold; Watch|And be ready to go back"
sources: [{"title": "Dockerfile overview", "url": "https://docs.docker.com/build/concepts/dockerfile/"}, {"title": "Using uv in Docker", "url": "https://docs.astral.sh/uv/guides/integration/docker/"}, {"title": "Canarying releases (Google SRE)", "url": "https://sre.google/workbook/canarying-releases/"}]
related: ["observability", "cost-and-speed", "small-and-open-models"]
aliases: ["docker", "deployment", "production", "rollout", "monitoring", "canary", "rollback"]
description: "Package it, keep secrets out of the code, release to a few people first, and watch quality, speed and cost."
image: "/assets/social/fde/deploy.png"
---
## Step 1. Package the agent

The repo has a `Dockerfile` for the orders agent. These are the lines that matter:

```dockerfile
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev
COPY shop ./shop
USER agent
HEALTHCHECK CMD python -c "import urllib.request as r; r.urlopen('http://127.0.0.1:8001/.well-known/agent-card.json')"
CMD ["uvicorn", "shop.orders_agent:app", "--factory", "--host", "0.0.0.0", "--port", "8001"]
```

- `--frozen` installs the exact versions you tested.
- `USER agent` avoids running as an administrator.
- The health check reads the agent card. If that fails, the agent isn't ready.

## Step 2. Run it

You need [Docker](https://docs.docker.com/get-started/get-docker/) for this step.

```bash
docker build -t orders-agent .
docker run -p 8001:8001 -e AGENT_URL=http://127.0.0.1:8001/ orders-agent
```

`AGENT_URL` is the address on the agent card. Set it to the one other agents will use, or they won't be able to reach yours.

## Step 3. Keep secrets out

Never put a key in the code, the image or a chat message. Use the customer's secret store and pass it in when the agent starts.

## Step 4. Release in stages

```text
1. Shadow      The agent answers, but only the team sees it. Compare with real replies.
2. Assist      Staff see its draft and decide what to send.
3. Small group Some customers get answers directly.
4. Everyone    Only after the numbers from your brief hold.
```

Decide before each stage what would make you go back, and practise going back once.

## Step 5. Watch four things

<div class="table" markdown="1">

| Watch | Because |
| --- | --- |
| **Quality:** a sample checked by people | Speed means nothing if the answers are wrong |
| **Speed:** typical and slowest replies | An average hides the bad ones |
| **Cost:** per finished task, not per call | Retries and long chats add up |
| **Handoffs:** how often a person takes over | A sudden rise means something changed |

</div>

## Check yourself

<details markdown="1"><summary>You run two copies of the agent. A user's second message says "task not found". Why?</summary>

Tasks are in the first copy's memory, and the second copy can't see them. Keep tasks in a shared database. The A2A SDK includes a database task store.

</details>

## Watch out for

Launching on a Friday, or to everyone at once. Both turn a small mistake into a long weekend.
