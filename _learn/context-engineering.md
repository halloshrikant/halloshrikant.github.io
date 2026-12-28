---
key: "context-engineering"
n: 7
group: "basics"
level: "Intermediate"
label: "Context engineering"
title: "What is context engineering?"
answer: "Context engineering is choosing what a model sees at each step, so it has the right information and little else."
flow: "Everything you have|Docs, history, tools; Select|What this step needs; Arrange|Clear and labelled; Model|Better chance of a good answer"
related: ["context-window", "agent-memory", "rag"]
aliases: ["context management", "compaction", "context rot"]
sources: [{"title": "Effective context engineering for AI agents, Anthropic", "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"}]
description: "Context engineering is choosing what a model sees at each step, so it has the right information and little else."
image: "/assets/social/learn/context-engineering.png"
---
Prompt engineering is about how you word the request. Context engineering is about everything else the model reads: documents, tool descriptions, earlier messages and results.

It matters most for agents. Every tool call adds more text, and a long job can bury the goal.

## Four useful moves

1. **Load when needed.** Give the agent a way to find a document, not every document. [Skills](/learn/agent-skills/) work like this.
2. **Trim.** Return the five fields that matter, not the whole record.
3. **Summarise.** Replace a long history with its key decisions. This is often called compaction.
4. **Split.** Give a separate agent the reading-heavy part, and pass back only its findings.

## Watch out for

Trimming can remove something important. Keep the original somewhere the agent can look it up again.
