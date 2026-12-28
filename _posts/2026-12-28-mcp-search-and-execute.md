---
title: "MCP search and execute: one API, two tools"
description: How to let an AI agent use a large API without loading every endpoint into its context.
date: 2026-12-28 06:30:00 +0000
tags: [MCP, AI agents]
repo: https://github.com/halloshrikant/mcp-search-execute-demo
image: /assets/social/mcp-search-and-execute.png
---
MCP (Model Context Protocol) is a standard way to give AI agents tools. A common way to connect an API is to make one tool for each endpoint. That works well for ten endpoints. For hundreds, it becomes expensive.

## The problem

Many MCP clients load every tool definition into the model's context before the agent does anything. Each definition has a name, a description and a full list of inputs. The agent carries all of them, even if the task needs only one.

{% include flow.html tone="warn" label="One tool per endpoint" steps="Load every tool|All definitions, up front; Call one tool|Then the next, and the next; Return every result|Each one fills the context" %}

Two things grow here. Tool definitions grow with your API. Results grow with every step, because each response goes back through the model, even when the agent only needs one field from it.

## The idea

Give the agent two tools instead:

- **`search(query)`** finds the right endpoints.
- **`execute(code)`** runs a short script against the API and returns the result.

The API description stays on the server. However large the API gets, the agent still sees two tools.

{% include flow.html label="Search and execute" steps="search()|Find the right endpoints; Write a script|Only for this task; execute()|Run it in a sandbox; Return the answer|Only what is needed" %}

Cloudflare published this design for its own API and calls it [Code Mode](https://blog.cloudflare.com/code-mode-mcp/). Anthropic describes a related approach in [Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp).

## A worked example

Suppose someone asks: *"Which unpaid invoices are over 30 days late?"*

First, the agent calls `search("unpaid invoices")`. The server returns a few matches, including `GET /invoices` with its `status` filter and the fields it returns.

Next, the agent writes a script and passes it to `execute`:

```python
unpaid = api.get("/invoices?status=unpaid")
late = [i for i in unpaid if i["days_late"] > 30]
result = [
    {
        "customer": api.get(f"/customers/{i['customer_id']}")["name"],
        "amount": i["amount"],
        "days_late": i["days_late"],
    }
    for i in late
]
```

The script makes several API calls and filters the data. The model never sees the full invoice list. It sees only this:

```json
[
  {"customer": "Acme Ltd", "amount": 1200.0, "days_late": 45},
  {"customer": "Northwind", "amount": 2400.0, "days_late": 61}
]
```

## Build the server

The MCP part is small. This is the core of it, shortened from the [demo repo](https://github.com/halloshrikant/mcp-search-execute-demo):

```python
mcp = MCPServer("search-execute")

@mcp.tool()
def search(query: str) -> str:
    """Find API endpoints by keyword. Call this before execute."""
    return json.dumps(spec.search(query))

@mcp.tool()
def execute(code: str) -> str:
    """Run Python against the API in a sandbox. Assign the answer to `result`."""
    return sandbox.run(code, api)
```

The real work is in what sits behind those two functions.

{% include flow.html tone="plain" label="Inside execute()" steps="Agent's script|Treated as untrusted; Sandbox|No files, no network; API client|Checks each call; Your API|Token stays here" %}

- **The sandbox** is [Monty](https://github.com/pydantic/monty), a Python interpreter made for code written by AI. The demo limits its time, memory and number of API calls.
- **The API client** is the only way out. It accepts only paths from your OpenAPI file, and it blocks writes unless you turn them on.
- **The token** stays in the server process. The agent's script can't read it.

## Try it

You need [uv](https://docs.astral.sh/uv/getting-started/installation/). There is no API key to set up.

```bash
git clone https://github.com/halloshrikant/mcp-search-execute-demo.git
cd mcp-search-execute-demo
uv run demo.py
```

To connect it to Claude Code, run this in the same folder:

```bash
claude mcp add search-execute -- uv --directory "$PWD" run server.py
```

The README explains how to use your own OpenAPI file.

## A mistake worth sharing

The first version of `search` in the demo returned the full schema for every match. It looked fine on a small test API. On GitHub's public API, one search returned more than 50,000 characters, which put back the overhead this design is meant to remove.

The fix was to return only field names and types, a couple of levels deep. **If you build this, test search on a large API, and measure what it returns.**

## How much will you save?

There is no single number. It depends on the size of your API, the model, prompt caching and the kind of task. Caching matters most here, because repeated tool definitions are often billed at a lower rate.

The demo includes a script that compares the size of the tool definitions for your own API:

```bash
uv run compare.py path/to/openapi.json
```

Treat that as a starting point. For a fair answer, run the same tasks both ways and compare total tokens, time and correct answers.

## When not to use it

- **You have a small set of tools.** Direct tools are simpler and easier to debug.
- **You can't run a sandbox safely.** Never run code written by a model directly on your server.
- **Each action needs approval.** One script can make many calls, so it's harder to review than a single tool call.
- **Search is weak.** If the agent can't find an endpoint, it can't use it. The demo uses simple keyword matching, which can miss on large APIs.

## Summary

One tool per endpoint makes the agent carry your whole API. Search and execute lets it look up what it needs, do the work in code and return only the answer. Start with a read-only API, measure it on real tasks, and keep direct tools where they already work well.
