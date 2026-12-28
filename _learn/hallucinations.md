---
key: "hallucinations"
n: 11
group: "basics"
level: "Beginner"
label: "Hallucinations"
title: "Why does AI make things up?"
answer: "A model writes what is likely, not what it has checked. When it doesn't know, it can still produce a confident and wrong answer, called a hallucination."
flow: "Unknown fact|Not in its sources; Likely-sounding text|Written with confidence; Wrong answer|Looks just like a right one"
tone: "warn"
related: ["rag", "evals", "guardrails"]
aliases: ["hallucination", "made up facts", "confabulation", "grounding", "factuality"]
sources: [{"title": "Why Language Models Hallucinate", "url": "https://arxiv.org/abs/2509.04664"}]
description: "A model writes what is likely, not what it has checked. When it doesn't know, it can still produce a confident and wrong answer, called a hallucination."
image: "/assets/social/learn/hallucinations.png"
---
Ask for a book on a rare topic and you may get a perfect title, a real author and a book that doesn't exist.

## Why it happens

Models learn patterns, and rare facts leave weak ones. Researchers also argue that common tests reward a guess over "I don't know", so models learn to guess.

## How to reduce it

1. **Give it the source.** Ask it to answer only from the text you provide.
2. **Allow "I don't know".** Say clearly that this is a good answer.
3. **Ask for quotes or links**, then check that they exist and support the claim.
4. **Use tools for facts.** A calculator or a database lookup beats memory.
5. **Measure it.** Test questions whose answer isn't in your documents.

You can make hallucinations rarer, but don't plan on zero. For medical, legal or financial decisions, keep a person in charge.
