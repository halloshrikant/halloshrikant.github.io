---
key: "interoperability"
n: 12
module: "agents"
label: "Mix frameworks"
title: "Make LangGraph, Google ADK and Strands agents work together"
goal: "Agents built with different frameworks can work together, because A2A is the same on the outside. One client can call them all."
flow: "One client|Same code each time; A2A|The shared language; Three agents|LangGraph, ADK, Strands"
run: "uv run 5_frameworks.py"
sources: [{"title": "LangGraph", "url": "https://docs.langchain.com/oss/python/langgraph/overview"}, {"title": "ADK with A2A", "url": "https://adk.dev/a2a/"}, {"title": "Strands Agents with A2A", "url": "https://strandsagents.com/docs/api/python/strands.multiagent.a2a.server/"}]
related: ["a2a", "multi-agent-systems", "orchestration-patterns"]
aliases: ["langgraph", "google adk", "agent development kit", "strands agents", "framework", "cross-framework", "interoperability"]
description: "Agents built with different frameworks can work together, because A2A is the same on the outside. One client can call them all."
image: "/assets/social/fde/interoperability.png"
---
Your customer's teams won't all choose the same framework. They don't have to.

## Step 1. Compare how each one goes online

<div class="table" markdown="1">

| Framework | How to offer it over A2A | Work needed |
| --- | --- | --- |
| **LangGraph** | Call your graph inside an `AgentExecutor` | A short wrapper |
| **Google ADK** | `to_a2a(agent)` | One line |
| **Strands Agents** | `A2AServer(agent=agent)` | One line |

</div>

## Step 2. Wrap a LangGraph agent

Build the graph as usual. Then call it inside `execute`:

```python
class DeliveryAgent(AgentExecutor):
    async def execute(self, context, event_queue):
        task = context.current_task or new_task_from_user_message(context.message)
        await event_queue.enqueue_event(task)
        updates = TaskUpdater(event_queue, task.id, task.context_id)
        result = await graph.ainvoke({"question": context.get_user_input()})
        await updates.add_artifact([new_text_part(result["answer"])], name="answer")
        await updates.complete()
```

## Step 3. Put a Google ADK agent online

```python
from google.adk.a2a.utils.agent_to_a2a import to_a2a

app = to_a2a(agent, host="127.0.0.1", port=PORT)
```

ADK writes the agent card for you.

## Step 4. Put a Strands agent online

```python
from strands.multiagent.a2a import A2AServer

app = A2AServer(agent=agent, host="127.0.0.1", port=PORT, enable_a2a_compliant_streaming=True).to_starlette_app()
```

## Step 5. Call all three with the same code

```python
card = await wait_for_card(url, process)
reply = await ask(card, question)
```

```bash
uv run 5_frameworks.py
```

The first run downloads the frameworks, so give it a few minutes.

```text
LangGraph (Delivery agent, A2A 1.0)
   you: Where is order 1045?
   agent: Order 1045 arrives tomorrow.

Google ADK (stock_agent, A2A 1.0)
   you: Do you have the shoes?
   agent: We have 4 of the shoes in stock.

Strands (Loyalty agent, A2A 0.3.0)
   you: How many points does Asha have?
   agent: Asha has 320 points.
```

Look at the versions. When this was tested in December 2026, Strands used an older version of A2A. The client read each card and adjusted by itself.

## Check yourself

<details markdown="1"><summary>Why does each agent run in its own environment?</summary>

They need different versions of the same packages. Running them apart avoids the clash, and it's how separate teams work anyway.

</details>

## Watch out for

Old tutorials. A2A changed a lot in version 1. If you see `A2AStarletteApplication`, the example is for an older version.
