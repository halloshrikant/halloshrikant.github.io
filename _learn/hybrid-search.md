---
key: "hybrid-search"
n: 14
group: "rag"
level: "Intermediate"
label: "Hybrid search and reranking"
title: "What are hybrid search and reranking?"
answer: "Hybrid search combines keyword and meaning-based search. Reranking then puts the best results first."
flow: "Question|\"Error 5012 at checkout\"; Two searches|Keywords and meaning; Merge|One list of candidates; Rerank|Best few go to the model"
related: ["rag", "embeddings", "rag-evaluation"]
aliases: ["BM25", "keyword search", "reranker", "reciprocal rank fusion", "RRF", "cross-encoder"]
sources: [{"title": "Hybrid search overview, Microsoft", "url": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview"}, {"title": "Contextual retrieval, Anthropic", "url": "https://www.anthropic.com/news/contextual-retrieval"}, {"title": "Retrieve and re-rank, Sentence Transformers", "url": "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html"}]
description: "Hybrid search combines keyword and meaning-based search. Reranking then puts the best results first."
image: "/assets/social/learn/hybrid-search.png"
---
Each kind of search misses something:

| Search type | Good at | Misses |
|---|---|---|
| Keyword | Names, codes, exact terms | Different words for the same idea |
| Meaning | Questions in everyday language | Exact codes and rare names |

Using both covers more ground. The two lists are then merged, often with a method called reciprocal rank fusion, which rewards results that rank well in either list.

## Why rerank?

The first search is fast but rough. A reranker reads the question and each candidate together, which is slower but more accurate. So you fetch many quickly, then rerank to keep the best few.

## When it's worth it

When your documents contain product codes, legal references or names, or when tests show the right passage is found but ranked too low.

## Watch out for

Each stage adds time and cost. Measure with and without it on your own questions.
