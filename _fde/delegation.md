---
key: "delegation"
n: 10
module: "agents"
label: "Delegate work"
title: "How one agent passes work to another"
goal: "To receive work, an agent needs one method called execute. To delegate, read the cards, pick the best match and send a message."
flow: "Request|\"Refund order 1042\"; Front desk|Compares the cards; Specialist|Does the work; Reply|Back to the front desk"
run: "uv run 3_delegate.py"
sources: [{"title": "Python quickstart (A2A docs)", "url": "https://a2a-protocol.org/latest/tutorials/python/1-introduction/"}, {"title": "A2A Python SDK", "url": "https://github.com/a2aproject/a2a-python"}]
related: ["orchestration-patterns", "multi-agent-systems", "a2a"]
aliases: ["delegation", "routing", "handoff", "agent executor", "a2a server", "a2a client"]
description: "To receive work, an agent needs one method called execute. To delegate, read the cards, pick the best match and send a message."
image: "/assets/social/fde/delegation.png"
---
## Step 1. Write the agent's work

Put the work in `execute`. It follows the same four parts each time: start the task, report progress, hand over the result and finish.

```python
class OrdersAgent(AgentExecutor):
    async def execute(self, context, event_queue):
        # 1. Start a task, or carry on with the one we were sent.
        task = context.current_task
        if task is None:
            task = new_task_from_user_message(context.message)
            await event_queue.enqueue_event(task)
        updates = TaskUpdater(event_queue, task.id, task.context_id)
```

Then use MCP to do the job, and report back:

```python
        await updates.start_work(new_text_message(f"Looking up order {found[0]}"))
        async with Client(SHOP_MCP) as shop:
            result = await shop.call_tool("get_order", {"order_id": found[0]})

        await updates.add_artifact([new_text_part(answer)], name="answer")
        await updates.complete()
```

This is where A2A and MCP meet. Outside, it's an A2A agent. Inside, it's an MCP client.

## Step 2. Put it online

```python
handler = DefaultRequestHandler(
    agent_executor=executor,
    task_store=InMemoryTaskStore(),
    agent_card=card,
)
routes = create_agent_card_routes(card) + create_jsonrpc_routes(handler, "/")
app = Starlette(routes=routes)
```

One route serves the card and the other receives messages.

## Step 3. Call it from another agent

```python
client = await create_client(agent, ClientConfig(httpx_client=http), interceptors=interceptors)
async for event in client.send_message(SendMessageRequest(message=message)):
```

Each event is a status change or part of the result. The full version is in `shop/client.py`.

## Step 4. Choose the right agent

The front desk compares the request with the tags on each card:

```python
scores = {card.name: sum(tag in words for skill in card.skills for tag in skill.tags) for card in cards}
best = max(cards, key=lambda card: scores[card.name])
return best if scores[best.name] else None
```

With a real model, give it the card descriptions and let it choose. Keep the last line's idea: if nothing fits, say so.

## Step 5. Run it

```bash
uv run 3_delegate.py
```

```text
You: Refund order 1042
   front desk: passing to Refunds agent
   Refunds agent: Refund 80 for order 1042? Reply confirm or stop.
You: confirm
   Refunds agent: Order 1042 refunded. Receipt R-1042.

You: What's the weather?
   front desk: no agent can do this
```

## Check yourself

<details markdown="1"><summary>Two agents both have the tag "order". What could happen?</summary>

A request with the word "order" could go to the wrong one. This happened while building this lesson. Use tags that tell your agents apart, and test the choice with real requests.

</details>

## Watch out for

Passing on the whole conversation. Send only what the other agent needs. It's cheaper, and it keeps private details private.
