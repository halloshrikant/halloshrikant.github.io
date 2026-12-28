---
key: "graphrag"
n: 15
group: "rag"
level: "Advanced"
label: "GraphRAG"
title: "What is GraphRAG?"
answer: "GraphRAG builds a map of the people, things and links in your documents. It can then answer questions that depend on connections or on the whole collection."
flow: "Documents|Your whole collection; Extract|People, things and links; Graph|Grouped and summarised; Answer|Across many documents"
related: ["rag", "agentic-rag", "hybrid-search"]
aliases: ["knowledge graph", "graph RAG", "entity extraction", "community summaries"]
sources: [{"title": "GraphRAG paper", "url": "https://arxiv.org/abs/2404.16130"}, {"title": "Microsoft GraphRAG project", "url": "https://microsoft.github.io/graphrag/"}]
description: "GraphRAG builds a map of the people, things and links in your documents. It can then answer questions that depend on connections or on the whole collection."
image: "/assets/social/learn/graphrag.png"
---
Ordinary RAG finds passages that look like your question. That works for "What is our refund period?" It struggles with "What are the main themes in these 5,000 complaints?", because no single passage holds the answer.

## RAG or GraphRAG?

| Question | Better fit |
|---|---|
| "What does clause 7 say?" | RAG |
| "Which suppliers are linked to the delayed projects?" | GraphRAG |
| "What are the main themes across everything?" | GraphRAG |

## How it works

In Microsoft's version, a model reads the documents and pulls out entities and how they relate. Related entities are grouped into communities, and each gets a summary. Broad questions are answered from those summaries.

## Watch out for

- **Cost up front.** A model has to read everything to build the graph.
- **Extraction mistakes.** Two spellings of one company can become two companies.
- **Updates.** New documents can change the graph and its summaries.

Start with ordinary RAG. Move on when real questions fail because they need connections.
