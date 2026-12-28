---
key: "tool-calling"
n: 18
group: "agents"
level: "Beginner"
label: "Tool calling"
title: "What is tool calling?"
answer: "Tool calling lets a model ask your code to do something, such as look up an order. The model asks, your code runs it, and the result goes back."
flow: "Model asks|get_order(\"1042\"); Your code checks|Allowed and valid?; Your code runs it|Returns the result; Model continues|With real facts"
related: ["mcp", "ai-agents", "agent-guardrails"]
aliases: ["function calling", "tool use", "structured output", "JSON schema"]
repo: "https://github.com/halloshrikant/ai-agent-from-scratch"
sources: [{"title": "Building effective agents, Anthropic", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
description: "Tool calling lets a model ask your code to do something, such as look up an order. The model asks, your code runs it, and the result goes back."
image: "/assets/social/learn/tool-calling.png"
---
The model never touches your database. It writes a request, and your program decides whether to carry it out.

You describe each tool with a name, a purpose and its inputs:

```json
{
  "name": "get_order",
  "description": "Look up an order's items and delivery status.",
  "input_schema": {
    "type": "object",
    "properties": {"order_id": {"type": "string"}},
    "required": ["order_id"]
  }
}
```

The exact field names differ between providers, but the idea is the same.

## Good tools

- Do one clear thing, and have a name that says it
- Return only what the model needs
- Give helpful errors: "No order 9999. Check the number."

## Watch out for

Treat the model's inputs like input from any user. Check them, and check that this person may see that order. The model can ask for something it shouldn't have.
