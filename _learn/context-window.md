---
key: "context-window"
n: 5
group: "basics"
level: "Beginner"
label: "Tokens and context windows"
title: "What are tokens and the context window?"
answer: "Tokens are the small pieces of text a model reads and writes. The context window is how many tokens it can work with at once."
flow: "Instructions|Rules for the model; History|The chat so far; Documents|Files and search results; Your question|All share one window"
tone: "plain"
related: ["context-engineering", "agent-memory", "cost-and-speed"]
aliases: ["token", "context length", "long context", "context limit"]
sources: [{"title": "Lost in the Middle", "url": "https://arxiv.org/abs/2307.03172"}]
description: "Tokens are the small pieces of text a model reads and writes. The context window is how many tokens it can work with at once."
image: "/assets/social/learn/context-window.png"
---
A token can be a word, part of a word or a punctuation mark. Each model splits text its own way, so the same page can be a different number of tokens in different models.

## Think of a desk

The context window is the model's desk. Everything it uses must fit on it: your instructions, the conversation, any documents and the answer itself. If something isn't on the desk, the model can't see it.

## Why it matters

- **Cost:** most paid models charge by the token.
- **Speed:** more text usually takes longer.
- **Quality:** a crowded desk makes the right page harder to find. Research on earlier models found they used information in the middle of a long text less well than at the start or end.

## What to do

Give the model what it needs for this task, not everything you have. That skill has a name: [context engineering](/learn/context-engineering/).
