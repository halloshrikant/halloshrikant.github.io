---
key: "answer-cache"
n: 8
module: "memory"
label: "Answer cache"
title: "Semantic caching: reuse an answer safely"
goal: "When someone asks a question that was already answered, send the saved answer. It's fast and uses no model tokens."
flow: "Question|“Do you ship to France?”; Same words?|Look it up; Same meaning?|Compare; Reuse|No model call"
code: ["assistant/memory/answer_cache.py"]
related: ["cost-and-speed", "embeddings", "agent-memory"]
aliases: ["cache", "semantic cache", "prompt caching", "redis", "speed"]
sources: [{"title": "Prompt caching (Claude)", "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"}, {"title": "Semantic caching (Redis)", "url": "https://redis.io/docs/latest/develop/ai/"}]
description: "When someone asks a question that was already answered, send the saved answer. It's fast and uses no model tokens."
image: "/assets/social/assistant/answer-cache.png"
---
## Step 1. Know the three caches

<div class="table" markdown="1">

| Cache | What it reuses | Model call? |
| --- | --- | --- |
| Same words | The whole answer | No |
| Same meaning | The whole answer | No |
| Prompt cache | The start of a long prompt, inside the model provider | Yes, but the repeated part costs less |

</div>

The first two are in our code. The third is a setting we send to Claude. It only works when the start of the prompt is long enough and exactly the same.

## Step 2. Look for the same words, then the same meaning

```python
saved = kv().get(_key(audiences, version)) or []
for item in saved:
    if item["plain"] == _plain(question):
        return item["answer"], "same words"
if saved:
    vector = embed_question(question)
    best = max(saved, key=lambda item: similarity(vector, item["vector"]))
    # Numbers must match too: 30 days and 14 days look alike to an embedding.
    same_numbers = re.findall(r"\d+", best["plain"]) == re.findall(r"\d+", _plain(question))
    if same_numbers and similarity(vector, best["vector"]) >= SAME_MEANING:
        return best["answer"], "same meaning"
return None, "nothing saved"
```

From [`assistant/memory/answer_cache.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/memory/answer_cache.py#L26-L37)

## Step 3. Make mistakes hard

A wrong saved answer goes to many people. Four rules protect us:

1. **Only general questions.** Anything about an order or a person is never saved.
2. **Separate by audience.** Staff answers can't reach customers.
3. **Separate by version.** When a document changes, old answers are no longer used.
4. **Numbers must match.** "30 days" and "14 days" look almost the same to an embedding.

The second and third rules are one line:

```python
return f"answers:{version}:{'+'.join(sorted(audiences))}"
```

From [`assistant/memory/answer_cache.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/memory/answer_cache.py#L18-L18)

## Step 4. Try it

Ask "Do you deliver to Ireland?" as Asha, then as Ravi. The second time, step 4 says it found a saved answer.

## Check yourself

<details markdown="1"><summary>"Can I return it?" and "Can't I return it?" look very similar. How do you stay safe?</summary>

Set the similarity limit high, and test pairs like this one. When you aren't sure, don't use the cache. A missed cache costs a little. A wrong answer costs trust.

</details>

## Watch out for

Saving "I don't know". Someone may add the missing document a minute later. We only save real answers.
