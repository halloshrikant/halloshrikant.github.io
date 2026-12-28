---
key: "rag"
n: 12
group: "rag"
level: "Beginner"
label: "RAG"
title: "What is RAG?"
answer: "Retrieval-augmented generation (RAG) finds relevant pages in your documents and gives them to the model, so it answers from them and not from memory."
flow: "Question|\"How long do I have to return shoes?\"; Search|Find the right passages; Add to prompt|Question plus passages; Answer|With its source"
related: ["embeddings", "hybrid-search", "rag-evaluation", "graphrag"]
aliases: ["retrieval augmented generation", "chat with documents", "knowledge base", "chunking", "grounding"]
sources: [{"title": "The original RAG paper", "url": "https://arxiv.org/abs/2005.11401"}]
description: "Retrieval-augmented generation (RAG) finds relevant pages in your documents and gives them to the model, so it answers from them and not from memory."
image: "/assets/social/learn/rag.png"
---
It's an open-book exam. The model doesn't need to remember your return policy. It needs to be handed the right page.

## Two parts

**Before anyone asks:** split your documents into passages (called chunks), turn each into an [embedding](/learn/embeddings/), and store them.

**When someone asks:** find the closest passages, add them to the prompt, and ask the model to answer from them.

## When it helps

Your information is private, changes often, or needs a source people can check.

## Watch out for

- **Search is usually the weak spot.** If the right passage isn't found, the model can't use it. Check what was retrieved before you blame the model.
- **Bad splitting.** A chunk that says "This applies for 30 days" is useless without its heading.
- **Permissions.** Search only what this user is allowed to read.

If your documents are short enough to fit in the prompt, start there. You may not need RAG.
