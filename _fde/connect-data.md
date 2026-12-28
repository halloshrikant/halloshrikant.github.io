---
key: "connect-data"
n: 6
module: "build"
label: "Connect data with MCP"
title: "How to connect a customer's data with MCP"
goal: "Wrap each thing the agent may look up in a small, well-described tool. Any app that supports MCP can then use it."
flow: "Customer system|Orders and policies; MCP server|Offers safe tools; Agent|Calls a tool; Answer|Based on real data"
run: "uv run 1_two_protocols.py"
sources: [{"title": "MCP Python SDK", "url": "https://github.com/modelcontextprotocol/python-sdk"}, {"title": "Build an MCP server", "url": "https://modelcontextprotocol.io/docs/develop/build-server"}, {"title": "MCP in Claude Code", "url": "https://code.claude.com/docs/en/mcp"}]
related: ["mcp", "tool-calling", "data-privacy"]
aliases: ["mcp server", "integration", "api", "database", "tools"]
description: "Wrap each thing the agent may look up in a small, well-described tool. Any app that supports MCP can then use it."
image: "/assets/social/fde/connect-data.png"
---
[MCP](/learn/mcp/) is a standard way to give an AI app tools and data. You write the tool once, and it works in many apps.

## Step 1. Create the server

```python
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("shop")
```

## Step 2. Turn a function into a tool

```python
@mcp.tool()
def get_order(order_id: str) -> dict[str, str | int]:
    """Look up an order: item, category, price, customer and days since delivery."""
    if order_id not in ORDERS:
        raise ToolError(f"There is no order {order_id}")
    return ORDERS[order_id]
```

Three parts matter to the agent:

- **The name and description** tell it when to use the tool.
- **The input types** tell it what to send.
- **The return type** gives it neat, structured data. A plain `dict` isn't enough: say what is inside, as in `dict[str, str | int]`.

In a real project, replace `ORDERS` with a call to the customer's API or database.

## Step 3. Start it

```python
if __name__ == "__main__":
    mcp.run()  # talks over stdin and stdout
```

## Step 4. Call it from Python

```python
async with Client(orders_agent.SHOP_MCP) as shop:
    result = await shop.call_tool("get_order", {"order_id": "1042"})
    print("   result:", result.structured_content)
```

## Step 5. Use it in Claude Code

The same server works in an app you may already have. Use the full path to your copy:

```bash
claude mcp add shop -- uv run --directory /full/path/to/multi-agent-a2a-mcp python -m shop.mcp_server
```

Then ask, "Can order 1042 still be returned?"

## Check yourself

<details markdown="1"><summary>The orders API has 60 endpoints. Do you make 60 tools?</summary>

No. Start with the two or three the use case needs. If you really need them all, see [search and execute](/blog/mcp-search-and-execute/).

</details>

## Watch out for

Giving a tool more access than it needs. Start with a read-only account, and never return data the agent has no reason to see.
