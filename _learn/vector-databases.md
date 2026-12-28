---
key: "vector-databases"
n: 13
group: "rag"
level: "Intermediate"
label: "Vector databases"
title: "What is a vector database?"
answer: "A vector database stores embeddings and quickly finds the ones closest in meaning to your question."
flow: "Passages|Split from documents; Vectors|One for each passage; Index|Built for fast lookup; Top matches|Closest to the question"
related: ["embeddings", "rag", "hybrid-search"]
aliases: ["vector store", "pgvector", "Redis", "FAISS", "ANN", "nearest neighbour", "HNSW"]
sources: [{"title": "pgvector, vector search for Postgres", "url": "https://github.com/pgvector/pgvector"}]
description: "A vector database stores embeddings and quickly finds the ones closest in meaning to your question."
image: "/assets/social/learn/vector-databases.png"
---
Comparing a question with ten passages is easy. Comparing it with ten million needs an index. Most vector databases use approximate search: they may miss a match now and then in return for much faster results.

## Do you need a separate one?

Often not. Many databases now have vector search built in, including Postgres through the pgvector extension. If your data already lives there, start there.

Think about a dedicated one when you have a very large collection, heavy traffic, or needs your current database can't meet.

## What to check

- Can it filter by things like date, department or access rights?
- Can it combine vector and keyword search?
- How do you update or delete a document?

## Watch out for

Delete means delete. When a document is removed, its passages must leave the index too, or your assistant will keep quoting it.
