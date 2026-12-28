---
key: "ai-agents"
n: 17
group: "agents"
level: "Beginner"
label: "AI agents"
title: "What is an AI agent?"
answer: "An AI agent is a model that uses tools, in a loop, until a job is done. It decides the next step itself."
flow: "Think|What do I need next?; Act|Use a tool; Observe|Read the result; Answer|Or go back to Think"
related: ["tool-calling", "workflows-or-agents", "agent-guardrails"]
aliases: ["agentic AI", "autonomous agent", "agent loop", "ai agent vs chatbot"]
article: "/blog/how-ai-agents-work/"
repo: "https://github.com/halloshrikant/ai-agent-from-scratch"
sources: [{"title": "Building effective agents, Anthropic", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
description: "An AI agent is a model that uses tools, in a loop, until a job is done. It decides the next step itself."
image: "/assets/social/learn/ai-agents.png"
---
A chatbot tells you how returns usually work. An agent looks up your order, checks the policy and tells you that you have 18 days left.

## What it's made of

- **A model** that decides what to do
- **Tools** it can use, such as search or a database lookup
- **A loop** that keeps going until the job is done or a limit is reached
- **Instructions** that set the goal and the rules

## When it helps

The steps can't be known in advance, because each one depends on what the last one found. Research, support cases and coding are common examples.

## Watch out for

Small errors can build up over many steps. Give the agent a way to check its work, limit how many steps it can take, and ask a person before anything that can't be undone.
