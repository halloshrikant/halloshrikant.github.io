---
key: "rag-evaluation"
n: 34
group: "quality"
level: "Intermediate"
label: "Evaluating RAG"
title: "How do you test a RAG system?"
answer: "Test the search and the answer separately. First ask whether it found the right passage, then whether the answer sticks to it."
flow: "Question|With a known answer; Search test|Right passage found?; Answer test|Supported by the passage?; Fix|The part that failed"
related: ["rag", "evals", "llm-as-a-judge", "hybrid-search"]
aliases: ["RAGAS", "DeepEval", "faithfulness", "groundedness", "recall", "precision", "context relevance"]
sources: [{"title": "Ragas paper", "url": "https://arxiv.org/abs/2309.15217"}]
description: "Test the search and the answer separately. First ask whether it found the right passage, then whether the answer sticks to it."
image: "/assets/social/learn/rag-evaluation.png"
---
| Question to ask | Usual name | If it fails |
|---|---|---|
| Did we find the right passages? | Recall | Fix splitting or search |
| Were the found passages useful? | Precision | Add reranking or filters |
| Is every claim supported by them? | Faithfulness | Fix the prompt or the model |
| Does it answer the question? | Relevance | Fix the prompt |

## Build a test set

For each question, note the correct answer and the passage that contains it. Take questions from real users, because they word things in ways you won't think of.

Include questions your documents **can't** answer. The right reply is "I don't know", and many systems fail here.

## Watch out for

An answer can be faithful and still wrong, if the document itself is out of date. Test your content as well as your code.
