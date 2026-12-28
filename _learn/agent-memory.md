---
key: "agent-memory"
n: 20
group: "agents"
level: "Intermediate"
label: "Agent memory"
title: "How do AI agents remember things?"
answer: "A model forgets everything between sessions. Memory means saving useful notes outside the model and loading the right ones later."
flow: "During the task|Notice something useful; Save|A short note; Next session|Find relevant notes; Load|Add them to the prompt"
related: ["context-window", "context-engineering", "data-privacy"]
aliases: ["long-term memory", "short-term memory", "episodic memory", "semantic memory", "state"]
sources: [{"title": "MemGPT paper", "url": "https://arxiv.org/abs/2310.08560"}]
description: "A model forgets everything between sessions. Memory means saving useful notes outside the model and loading the right ones later."
image: "/assets/social/learn/agent-memory.png"
---
## Two kinds

**Short-term memory** is the current conversation. It lives in the [context window](/learn/context-window/) and is gone when the session ends.

**Long-term memory** is stored outside, in a file or a database. It can hold:

- Facts: "Prefers short answers"
- Events: "Refund for order 1042 approved in May"
- Know-how: "Run the tests before opening a pull request"

## Start simple

A text file of notes that the agent reads at the start is easy to build, read and correct. Add search when the file gets too long.

## Watch out for

- **Old facts.** People move and prices change. Store dates, and update notes instead of piling them up.
- **Wrong facts.** A mistake saved once is repeated every time.
- **Planted facts.** Text from a web page or email shouldn't become a memory without a check.
- **Privacy.** Let people see and delete what is kept about them.
