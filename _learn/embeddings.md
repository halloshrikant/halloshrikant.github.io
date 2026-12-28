---
key: "embeddings"
n: 8
group: "basics"
level: "Intermediate"
label: "Embeddings"
title: "What are embeddings?"
answer: "An embedding turns text into a list of numbers that captures its meaning. Texts with similar meanings get similar numbers."
flow: "Text|\"How do I get my money back?\"; Embedding model|Turns it into numbers; Compare|Find the closest matches; Match|\"Refund policy\""
related: ["vector-databases", "rag", "hybrid-search"]
aliases: ["vector", "semantic search", "cosine similarity", "embedding model"]
sources: [{"title": "Retrieve and re-rank, Sentence Transformers", "url": "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html"}]
description: "An embedding turns text into a list of numbers that captures its meaning. Texts with similar meanings get similar numbers."
image: "/assets/social/learn/embeddings.png"
---
Picture a map where every sentence has a place. "Refund policy" and "How do I get my money back?" share no words, but they sit close together because they mean similar things.

## Where they're used

- **Search by meaning**, the first step in many RAG systems
- **Recommendations**, such as "articles like this one"
- **Grouping**, such as sorting support tickets by theme
- **Finding duplicates** that are worded differently

## Watch out for

- **Exact codes.** Embeddings can confuse "error 5012" with "error 5021". Add keyword search for those. See [hybrid search](/learn/hybrid-search/).
- **Mixing models.** Numbers from two different embedding models can't be compared. If you change the model, process all your text again.
- **Similar isn't the same as correct.** "Returns are allowed" and "Returns are not allowed" can be close neighbours.
