---
key: "reranking"
n: 6
module: "knowledge"
label: "Reranking"
title: "Reranking: keep only what answers the question"
goal: "Search is fast but rough. A second model reads the best results carefully and throws away what doesn't answer the question."
flow: "Search|10 possible pieces; Rerank|Read each one; Keep|The best 3; Or say no|Nothing fits"
code: ["assistant/rag/rerank.py", "assistant/agents/knowledge.py"]
related: ["hybrid-search", "rag-evaluation", "hallucinations"]
aliases: ["rerank", "cross encoder", "relevance", "threshold", "top k"]
sources: [{"title": "Cross-encoders (Sentence Transformers)", "url": "https://sbert.net/examples/cross_encoder/applications/README.html"}, {"title": "Contextual retrieval (Anthropic)", "url": "https://www.anthropic.com/engineering/contextual-retrieval"}]
description: "Search is fast but rough. A second model reads the best results carefully and throws away what doesn't answer the question."
image: "/assets/social/assistant/reranking.png"
---
## Step 1. See why search isn't enough

Search compares numbers that were made before anyone asked a question. A reranker reads the question and one piece **together**, so it can tell "about refunds" from "answers this refund question". It's slower, so it only reads the top 10.

## Step 2. Score, sort and cut

```python
def rerank(question: str, chunks: list[dict], keep=3) -> list[dict]:
    if not chunks:
        return []
    scores = _model().rerank(question, [chunk["text"] for chunk in chunks])
    ranked = sorted(({**c, "score": round(float(s), 2)} for c, s in zip(chunks, scores)), key=lambda c: -c["score"])
    return [chunk for chunk in ranked if chunk["score"] > KEEP_ABOVE][:keep]
```

From [`assistant/rag/rerank.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/rag/rerank.py#L19-L24)

## Step 3. Let it say "nothing fits"

The most useful line is the limit. If every piece scores below it, we stop before we call the model.

```python
if not best:
    return {"outcome": "not_found", "text": f"{DONT_KNOW} Would you like to talk to a person?", "sources": []}
```

From [`assistant/agents/knowledge.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/knowledge.py#L32-L33)

A model that gets no useful facts is likely to guess. An honest "I don't have information about that" is better, and it costs nothing.

## Step 4. Choose the limit with real questions

Our first limit was too strict and lost good answers, and one document didn't use the word "shoes" that customers use. We found both by testing real questions, changed the text and the limit, and tested again.

```bash
uv run python -m evals.run
```

## Check yourself

<details markdown="1"><summary>The right piece isn't in the 10 that search found. Can reranking help?</summary>

No. It can only choose from what it gets. Fix the chunks, the search or the documents first.

</details>

## Watch out for

Sending every result to the model "just in case". More text costs more, and the useful part gets harder to find.
