---
key: "agent-sdk"
n: 13
module: "agents"
label: "Agent SDK: high code and low code"
title: "Build an AI agent with high code or low code"
goal: "Some agents need real logic, and some only need instructions and facts. Build one of each, and make them look the same from outside."
flow: "Simple?|A YAML file; Complex?|A Python function; Same card|Both speak A2A; Same checks|Sign-in and traces"
code: ["assistant/agents/serve.py", "assistant/agents/orders.py", "assistant/agents/store.agent.yaml", "assistant/agents/low_code.py"]
related: ["a2a", "ai-agents", "skills-or-something-else"]
aliases: ["agent sdk", "low code", "no code", "high code", "adk", "langgraph", "dify", "langflow", "n8n", "copilot studio"]
sources: [{"title": "A2A Python SDK", "url": "https://github.com/a2aproject/a2a-python"}, {"title": "Agent Config (Google ADK)", "url": "https://google.github.io/adk-docs/agents/config/"}]
description: "Some agents need real logic, and some only need instructions and facts. Build one of each, and make them look the same from outside."
image: "/assets/social/assistant/agent-sdk.png"
---
## Step 1. Choose the kind

<div class="table" markdown="1">

| | Low code | High code |
| --- | --- | --- |
| You write | A file, or boxes on a screen | A program |
| Good for | Answering from fixed facts, simple steps | Permissions, data, special rules |
| Who can change it | Almost anyone on the team | A developer |
| Hard part | Doing something unusual | Taking care of the code |

</div>

## Step 2. Build a low-code agent

This is the whole store agent. There is no Python.

```yaml
name: store
card:
  title: Store agent
  description: Answers questions about opening hours, the address and how to contact us.
  skill: store
  examples: ["What time do you open?", "Where is your shop?"]
instructions: Answer in one friendly sentence.
facts:
  - We are open Monday to Saturday from 9 am to 6 pm, and closed on Sunday.
  - Our shop is at 12 Market Street, Leeds.
  - You can phone us on 0113 496 0000 during opening hours.
```

From [`assistant/agents/store.agent.yaml`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/store.agent.yaml#L3-L13)

Copy the file, change the words, then add its name to the registry, the policy and the intents. You have a new agent.

## Step 3. Build a high-code agent

The orders agent must check who owns the order, so it needs code. It's one function.

```python
with step("Look up the order", kind="TOOL") as s:
    order = ORDERS.get(order_id)
    # The same reply for "doesn't exist" and "isn't yours", so we never reveal which.
    if order is None or not await allowed("read_order", who, owner=order["owner"]):
        s.detail = "not found, or not allowed"
        return _reply("not_found", f"I can't find order {order_id} in your account.")
    s.detail = f"order {order_id}"
```

From [`assistant/agents/orders.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/orders.py#L24-L30)

It uses no language model. An agent is a service with a job, and this job is a lookup.

## Step 4. Give both the same outside

One small piece of code turns either kind into an A2A agent, with a card, a sign-in check and traces.

```python
agents = [
    make_agent("knowledge", knowledge.answer, **knowledge.CARD),
    make_agent("orders", orders.answer, **orders.CARD),
]
for file in sorted(Path(__file__).parent.glob("*.agent.yaml")):
    settings = yaml.safe_load(file.read_text())
    agents.append(make_agent(settings["name"], agent_from_yaml(settings), **settings["card"]))
```

From [`assistant/agents/serve.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/serve.py#L98-L104)

## Step 5. Move to a framework when you need it

When an agent must plan, use many tools or wait for approval, a framework helps. The [A2A + MCP course section](/fde/a2a-and-mcp/) builds agents with LangGraph, ADK and Strands. They can join this registry too.

## Check yourself

<details markdown="1"><summary>Your low-code agent now needs "only show this to managers". What do you do?</summary>

Put the rule in the policy, not in the agent's instructions. If the agent needs different data for each person, move it to high code.

</details>

## Watch out for

Using instructions as security. "Never show private data" is a request to the model, not a lock.
