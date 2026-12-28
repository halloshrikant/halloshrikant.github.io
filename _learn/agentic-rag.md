---
key: "agentic-rag"
n: 16
group: "rag"
level: "Advanced"
label: "Agentic RAG"
title: "What is agentic RAG?"
answer: "In agentic RAG, an agent runs the search. It decides what to look for, checks what it found, and searches again if needed."
flow: "Question|Has several parts; Plan|What to look up first; Search and check|Is this enough?; Answer|Or search again"
related: ["rag", "ai-agents", "graphrag"]
aliases: ["agentic retrieval", "multi-hop", "query rewriting", "deep research"]
sources: [{"title": "Agentic RAG survey", "url": "https://arxiv.org/abs/2501.09136"}]
description: "In agentic RAG, an agent runs the search. It decides what to look for, checks what it found, and searches again if needed."
image: "/assets/social/learn/agentic-rag.png"
---
Ordinary RAG searches once and answers with whatever comes back. A person wouldn't work that way. They'd read a result, notice something missing and look again.

## Example

"Did our travel policy get stricter after the 2025 review?" An agent might:

1. Find the current policy
2. Find the version before the review
3. Compare them
4. Search for the review itself to confirm the reason

## When it helps

Questions with several parts, answers spread over different systems, or searches where the first try is often wrong.

## Watch out for

Every extra search adds time and cost, and an agent can go round in circles. Set a limit on searches and let it say "I couldn't find this". If most questions need one lookup, ordinary RAG is faster and easier to test.
