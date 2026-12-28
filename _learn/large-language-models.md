---
key: "large-language-models"
n: 4
group: "basics"
level: "Beginner"
label: "Large language models"
title: "What is a large language model?"
answer: "A large language model (LLM) is a program trained on huge amounts of text to predict what comes next. That simple skill lets it write, summarise, translate and code."
flow: "Your text|Split into tokens; Model|Scores possible next tokens; One token|Picked and added; Repeat|Until the answer is complete"
related: ["context-window", "hallucinations", "reasoning-models"]
aliases: ["LLM", "GPT", "transformer", "foundation model", "generative AI", "neural network"]
sources: [{"title": "Attention Is All You Need, the transformer paper", "url": "https://arxiv.org/abs/1706.03762"}]
description: "A large language model (LLM) is a program trained on huge amounts of text to predict what comes next. That simple skill lets it write, summarise, translate and code."
image: "/assets/social/learn/large-language-models.png"
---
Type "The capital of France is" and the most likely next word is "Paris". An LLM does this again and again, one small piece at a time, until it has a full answer.

## How it learns

1. **Pre-training:** it reads a vast amount of text and learns patterns.
2. **Post-training:** people and automated checks teach it to be helpful and to follow instructions.

After training, the model doesn't learn from your chat by itself. An app may save things for later, but that is a separate feature.

## What it's good at

Working with language: drafting, rewriting, summarising, sorting text into groups, explaining and writing code.

## Watch out for

A model produces likely text, which isn't always true text. For facts that matter, give it a source to work from. [RAG](/learn/rag/) is the usual way.
