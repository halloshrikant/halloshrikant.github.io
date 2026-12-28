---
key: "agent-cards-and-tasks"
n: 9
module: "agents"
label: "Agent cards and tasks"
title: "Agent cards, discovery and the life of a task"
goal: "An agent card says what an agent can do and how to reach it. A task tracks one piece of work from start to finish."
flow: "Find|Read the agent's card; Send|A message starts a task; Follow|Working, or needs input; Finish|Completed, or failed"
run: "uv run 2_cards_and_tasks.py"
sources: [{"title": "Agent discovery (A2A docs)", "url": "https://a2a-protocol.org/latest/topics/agent-discovery/"}, {"title": "Life of a task (A2A docs)", "url": "https://a2a-protocol.org/latest/topics/life-of-a-task/"}, {"title": "A2A specification", "url": "https://a2a-protocol.org/latest/specification/"}]
related: ["a2a", "multi-agent-systems", "human-in-the-loop"]
aliases: ["agent card", "well-known", "discovery", "registry", "task state", "input required", "lifecycle"]
description: "An agent card says what an agent can do and how to reach it. A task tracks one piece of work from start to finish."
image: "/assets/social/fde/agent-cards-and-tasks.png"
---
## Step 1. Describe what your agent can do

Each skill has an id, a plain description, tags and examples. Other agents use these to decide whether to call yours.

```python
AgentSkill(
    id="check_return",
    name="Check a return",
    description="Says if an order can still be returned, and for how long.",
    tags=["return", "policy"],
    examples=["Can I return order 1042?"],
)
```

## Step 2. Put it in an agent card

The card adds the address, the protocol version and what the agent supports.

```python
AgentCard(
    name=name,
    description=description,
    version="1.0.0",
    supported_interfaces=[
        AgentInterface(url=url, protocol_binding="JSONRPC", protocol_version="1.0")
    ],
    capabilities=AgentCapabilities(streaming=True, push_notifications=True),
    default_input_modes=["text/plain"],
    default_output_modes=["text/plain"],
    skills=skills,
)
```

Every agent serves its card at the same path, so it's easy to find:

```text
https://your-agent.example.com/.well-known/agent-card.json
```

## Step 3. Discover agents

Keep a list of addresses you trust and read each card. Larger companies often keep this list in a shared registry.

```python
async with httpx.AsyncClient() as http:
    return [await A2ACardResolver(http, url).get_agent_card() for url in KNOWN_AGENTS]
```

## Step 4. Follow the task

An agent can answer with a simple message, or start a **task** for work that takes time. A task moves through these states:

{% include diagrams/lifecycle.html %}

A finished task never starts again. To ask a follow-up question, send a new message with the same `context_id`, so the agent knows it's the same conversation.

## Step 5. Pause and ask for more

If something is missing, the agent pauses the task instead of guessing.

```python
if not found:
    await updates.requires_input(new_text_message("Which order number?"))
    return
```

The caller answers with the same task and context ids:

```python
message.task_id, message.context_id = continues.task_id, continues.context_id
```

## Step 6. Run it

```bash
uv run 2_cards_and_tasks.py
```

```text
Task 2: the agent needs more, so the task pauses
   submitted
   input-required: Which order number?
   you: 1043
   working: Looking up order 1043
   working: Checking the return policy
   artifact: No. The return period for order 1043 (desk lamp) ended 15 days ago.
   completed
```

The **artifact** is the result. Status messages only tell you how it's going.

## Check yourself

<details markdown="1"><summary>What is the difference between "failed" and "rejected"?</summary>

Failed means the agent tried and something went wrong. Rejected means it decided not to do the work, for example because you aren't allowed to ask for it.

</details>

## Watch out for

Trusting a card because it looks right. Anyone can publish one. Only call agents from a list you control, over HTTPS.
