---
key: "a2a"
n: 26
group: "multi"
level: "Advanced"
label: "A2A"
title: "What is the A2A protocol?"
answer: "Agent2Agent (A2A) is an open standard that lets agents built by different teams or companies find each other and work together."
flow: "Your agent|Needs a specialist; Agent card|Says what the other can do; Task|Sent in a standard form; Result|Its inner workings stay private"
related: ["mcp", "multi-agent-systems", "agent-guardrails"]
aliases: ["agent2agent", "agent to agent", "agent card", "interoperability"]
sources: [{"title": "A2A protocol", "url": "https://a2a-protocol.org/latest/"}]
course: "/fde/a2a-and-mcp/"
description: "Agent2Agent (A2A) is an open standard that lets agents built by different teams or companies find each other and work together."
image: "/assets/social/learn/a2a.png"
---
## A2A or MCP?

They solve different problems and can be used together:

- **MCP** connects an agent to tools and data. "Look up this flight."
- **A2A** connects an agent to another agent. "Arrange this trip and tell me when it's done."

## How it works

Each agent publishes an agent card that describes what it does and how to reach it. Another agent reads the card, sends a task and follows its progress. Neither has to reveal its prompts, memory or tools.

## When it helps

The agents belong to different teams, vendors or platforms. If you own all of them and they run in one program, ordinary function calls are simpler.

## Watch out for

Another company's agent is an outside party. Check who it is, share only what the task needs, and treat its replies as untrusted input.
