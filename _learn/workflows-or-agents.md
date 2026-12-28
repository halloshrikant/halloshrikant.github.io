---
key: "workflows-or-agents"
n: 23
group: "multi"
level: "Beginner"
label: "Workflow or agent?"
title: "Do you need a workflow or an agent?"
answer: "In a workflow, your code decides the steps. In an agent, the model does. Use a workflow when you know the steps in advance."
flow: "Single prompt|Start here; Workflow|Known steps; One agent|Steps depend on results; Several agents|Only if one can't cope"
tone: "plain"
related: ["orchestration-patterns", "ai-agents", "multi-agent-systems"]
aliases: ["agentic workflow", "automation", "pipeline", "LangGraph"]
sources: [{"title": "Building effective agents, Anthropic", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
description: "In a workflow, your code decides the steps. In an agent, the model does. Use a workflow when you know the steps in advance."
image: "/assets/social/learn/workflows-or-agents.png"
---
| | Workflow | Agent |
|---|---|---|
| Who picks the steps | Your code | The model |
| Cost and time | Easier to predict | Varies |
| Testing | Test each step | Test whole runs |
| Best for | Invoices, forms, routine reports | Research, support cases, coding |

## Example

Processing invoices is a workflow: read it, take out the fields, check the total, save it. A model may help with the reading, but the order never changes.

Finding out why a customer was charged twice is a job for an agent. Where to look next depends on what turns up.

## Mix them

Many good systems are workflows with one agent inside, at the step that needs judgement. You get flexibility where it helps and certainty everywhere else.
