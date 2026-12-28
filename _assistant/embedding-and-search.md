---
key: "embedding-and-search"
n: 5
module: "knowledge"
label: "Embedding and search"
title: "Embeddings and hybrid search, explained with code"
goal: "Find text by what it means and by the exact words it uses, then join both results into one list."
flow: "Question|“Send it back”; Meaning|Finds “return”; Words|Finds “Express”; Join|One list"
code: ["assistant/rag/embed.py", "assistant/rag/search.py", "assistant/memory/store.py"]
related: ["embeddings", "hybrid-search", "vector-databases"]
aliases: ["embedding", "vector", "semantic search", "bm25", "rrf", "pgvector", "rag"]
sources: [{"title": "pgvector", "url": "https://github.com/pgvector/pgvector"}, {"title": "PostgreSQL full text search", "url": "https://www.postgresql.org/docs/current/textsearch.html"}]
description: "Find text by what it means and by the exact words it uses, then join both results into one list."
image: "/assets/social/assistant/embedding-and-search.png"
---
## Step 1. Turn text into numbers

An embedding is a list of numbers that holds the meaning of a text. Texts with a similar meaning get similar numbers.

```python
def embed_question(text: str) -> list[float]:
    return next(iter(_model().query_embed([text]))).tolist()
```

From [`assistant/rag/embed.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/rag/embed.py#L23-L24)

This model runs on your laptop, so your documents never leave it.

## Step 2. Search in two ways

<div class="table" markdown="1">

| Search | Good at | Misses |
| --- | --- | --- |
| By meaning | "Can I send it back?" finds the returns page | Exact codes and names |
| By words | "Express", order codes, product names | The same idea in other words |

</div>

Use both, and join them.

```python
def search(question: str, audiences: list[str], limit=10) -> list[dict]:
    """The audience filter runs inside the database, so private text never leaves it."""
    by_meaning = store().search_meaning(embed_question(question), audiences, limit)
    by_words = store().search_words(question, audiences, limit)
    return fuse(by_meaning, by_words)[:limit]
```

From [`assistant/rag/search.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/rag/search.py#L23-L27)

`audiences` is part of the database search itself. Private text is never fetched for the wrong person.

## Step 3. Join the two lists

The scores from the two searches can't be compared, so use the position instead. A piece near the top of either list does well, and one that is in both does best.

```python
scores, found = {}, {}
for results in lists:
    for rank, chunk in enumerate(results):
        scores[chunk["id"]] = scores.get(chunk["id"], 0) + 1 / (60 + rank)
        found[chunk["id"]] = chunk
return [found[i] for i in sorted(scores, key=scores.get, reverse=True)]
```

From [`assistant/rag/search.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/rag/search.py#L32-L37)

This is called reciprocal rank fusion.

## Step 4. Keep the numbers in one place

On your laptop the pieces are in SQLite. With `DATABASE_URL` set, they go to Postgres with pgvector. The code above stays the same.

## Check yourself

<details markdown="1"><summary>You change the embedding model. What else must you do?</summary>

Embed every document again. Numbers from two different models can't be compared, even when the lists have the same length.

</details>

## Watch out for

Filtering private results after the search, in your own code. One forgotten filter shows staff text to customers. Filter inside the database.
