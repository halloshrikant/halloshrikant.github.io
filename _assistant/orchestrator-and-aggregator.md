---
key: "orchestrator-and-aggregator"
n: 14
module: "agents"
label: "Orchestrator and aggregator"
title: "Orchestrate several agents and join their answers"
goal: "The orchestrator runs the right agents at the same time. The aggregator turns their replies into one clear answer, even when one fails."
flow: "Find|An agent for each intent; Check|Is it allowed?; Run|All together; Join|One answer"
code: ["assistant/brain/orchestrator.py", "assistant/brain/aggregator.py"]
related: ["orchestration-patterns", "multi-agent-systems", "a2a"]
aliases: ["orchestration", "cross agent", "aggregator", "supervisor", "parallel", "fan out", "multi agent"]
sources: [{"title": "Orchestrator and parallel workflows", "url": "https://www.anthropic.com/engineering/building-effective-agents"}, {"title": "asyncio.gather", "url": "https://docs.python.org/3/library/asyncio-task.html"}]
description: "The orchestrator runs the right agents at the same time. The aggregator turns their replies into one clear answer, even when one fails."
image: "/assets/social/assistant/orchestrator-and-aggregator.png"
---
## Step 1. Run the agents together

Two questions don't depend on each other, so nobody should wait.

```python
return await asyncio.gather(*(_one(intent, who, extra) for intent in intents))
```

From [`assistant/brain/orchestrator.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/brain/orchestrator.py#L14-L14)

## Step 2. Check, then call, with a time limit

For each intent: find the agent, ask the policy, then send the question over A2A.

```python
if not await allowed("use_agent", who, agent=agent.name):
    s.detail = "refused by the policy"
    text = "Please sign in to ask about orders." if who["role"] == "guest" else "You don't have access to that."
    return _problem("denied", text)
try:
    reply = await asyncio.wait_for(agent.ask(intent["text"], who, extra), TIME_LIMIT)
except Exception as error:  # a broken agent must not break the chat
    s.fail(error)
    return _problem("unavailable", f"I couldn't reach the {agent.card.name.lower()} just now.")
```

From [`assistant/brain/orchestrator.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/brain/orchestrator.py#L22-L30)

An agent that is slow or broken becomes a short message. It doesn't stop the others.

## Step 3. Join the replies

```python
for reply in sorted(replies, key=lambda r: r["outcome"] != "answered"):  # good news first
    if reply["text"] not in texts:
        texts.append(reply["text"])
    for source in reply["sources"]:
        sources[(source["title"], source["section"])] = source
```

From [`assistant/brain/aggregator.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/brain/aggregator.py#L10-L14)

The useful answer comes first, repeated text is removed, and the sources are joined.

## Step 4. Decide who writes the final answer

<div class="table" markdown="1">

| Way | Good | Bad |
| --- | --- | --- |
| Join in code (ours) | Free, fast, always the same | Can read like two answers |
| A model rewrites it | Reads smoothly | Costs more, and can add mistakes, so check it again |

</div>

## Step 5. Break it on purpose

Run it with Docker, stop the agents, and ask a question:

```bash
docker compose stop agents
```

You get a clear message, not an error. Start them again with `docker compose start agents`.

## Check yourself

<details markdown="1"><summary>"Cancel my order, then tell me when I get my money." Can the agents run together?</summary>

No. The second answer depends on the first. Run them one after the other, and ask the user to confirm before you cancel anything.

</details>

## Watch out for

Letting agents call each other freely. One orchestrator that makes every call is easier to follow, limit and fix.
