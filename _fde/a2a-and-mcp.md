---
key: "a2a-and-mcp"
n: 8
module: "agents"
label: "A2A and MCP"
title: "What is the difference between A2A and MCP?"
goal: "MCP connects an agent to tools and data. A2A connects an agent to another agent. Most multi-agent systems use both."
diagram: "system"
flow: "You|Ask a question; Agent|Needs help from another; A2A|Agent to agent; MCP|Agent to tools"
run: "uv run 1_two_protocols.py"
sources: [{"title": "A2A and MCP (A2A docs)", "url": "https://a2a-protocol.org/latest/topics/a2a-and-mcp/"}, {"title": "What is A2A?", "url": "https://a2a-protocol.org/latest/topics/what-is-a2a/"}, {"title": "Model Context Protocol", "url": "https://modelcontextprotocol.io/"}]
related: ["a2a", "mcp", "multi-agent-systems"]
aliases: ["agent2agent", "protocol", "difference", "versus", "vs"]
description: "MCP connects an agent to tools and data. A2A connects an agent to another agent. Most multi-agent systems use both."
image: "/assets/social/fde/a2a-and-mcp.png"
---
This is the system you'll build in this module. The labels show which protocol connects each pair.

## Step 1. Compare them

<div class="table" markdown="1">

| | MCP | A2A |
| --- | --- | --- |
| Connects | An agent to tools and data | An agent to another agent |
| You send | A function name and its inputs | A message, in plain words or data |
| Who decides how | You do | The other agent does |
| It returns | A result | A message, or a task you can follow |
| It can ask you back | Yes, for missing input | Yes, and the task waits for you |
| Like | Using a calculator | Asking a colleague |

</div>

## Step 2. Call a tool with MCP

You choose the function and fill in its inputs.

```python
async with Client(orders_agent.SHOP_MCP) as shop:
    result = await shop.call_tool("get_order", {"order_id": "1042"})
```

You get raw data back: the item, its price and the days since delivery. You still have to work out the answer.

## Step 3. Ask an agent with A2A

You say what you want. The agent decides how.

```python
reply = await ask(f"http://127.0.0.1:{orders_agent.PORT}", "Can I return order 1042?")
```

`ask` is a small helper in `shop/client.py`. You get a finished answer. Behind it, the orders agent made two MCP calls that you never saw.

## Step 4. Run both

```bash
uv run 1_two_protocols.py
```

```text
MCP: call a tool. You choose the function and its inputs.
   tools: ['get_order', 'get_return_policy']
   result: {'item': 'running shoes', 'category': 'shoes', 'price': 80, ...}

A2A: ask an agent. It decides how to do the job.
   reply: Yes. Order 1042 (running shoes) can be returned for 18 more days.
```

## Check yourself

<details markdown="1"><summary>Your agent needs to read a database. MCP or A2A?</summary>

MCP. A database is a tool: you know what to ask and you get data back.

</details>

<details markdown="1"><summary>Your agent needs the finance team's agent to approve an invoice. Which one?</summary>

A2A. The other agent has its own rules, may take a while and may ask questions.

</details>

## Watch out for

Using A2A when a function call would do. If one team owns all the code and it runs in one program, you don't need a protocol between agents.
