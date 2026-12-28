---
key: "conversation-history"
n: 7
module: "memory"
label: "Conversation history"
title: "Short-term and permanent chat memory"
goal: "Keep active chats in a fast cache and every chat in a database, so follow-up questions work and nothing is lost."
flow: "New message|Whose chat is it?; Cache|Active chats; Database|Every chat; Delete|When they ask"
code: ["assistant/memory/history.py", "assistant/memory/kv.py", "assistant/memory/store.py"]
related: ["agent-memory", "context-window", "data-privacy"]
aliases: ["memory", "history", "redis", "postgres", "session", "short term", "long term", "permanent"]
sources: [{"title": "Redis key expiry", "url": "https://redis.io/docs/latest/commands/expire/"}, {"title": "A2A context and tasks", "url": "https://a2a-protocol.org/latest/topics/life-of-a-task/"}]
description: "Keep active chats in a fast cache and every chat in a database, so follow-up questions work and nothing is lost."
image: "/assets/social/assistant/conversation-history.png"
---
## Step 1. Know the two kinds

<div class="table" markdown="1">

| | Short-term | Permanent |
| --- | --- | --- |
| Holds | Chats active in the last 30 minutes | Every chat |
| Kept in | Redis, or this program's memory | Postgres, or SQLite |
| If it disappears | We read the database again | The chat is lost, so back it up |

</div>

## Step 2. Look in the fast place first

```python
key = f"chat:{user}:{conversation}"
messages = kv().get(key)
if messages is not None:
    return messages, "cache"
owner = store().owner(conversation)
if owner is None:
    return [], "new"
if owner != user:
    raise NotYours
messages = store().messages(conversation)
kv().set(key, messages, ACTIVE_FOR)
return messages, "database"
```

From [`assistant/memory/history.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/memory/history.py#L15-L26)

The user's name is part of the key, and the database copy has an owner. Knowing the id of someone else's chat isn't enough to read it.

## Step 3. Save to both

```python
def save(conversation: str, user: str, history: list[dict], question: str, answer: str, info: dict):
    new = [{"role": "user", "text": question, "info": {}}, {"role": "assistant", "text": answer, "info": info}]
    for message in new:
        store().add_message(conversation, user, message["role"], message["text"], message["info"])
    kv().set(f"chat:{user}:{conversation}", (history + new)[-50:], ACTIVE_FOR)
```

From [`assistant/memory/history.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/memory/history.py#L29-L33)

## Step 4. Use it for follow-ups

"What about headphones?" means nothing alone. The intent step sees that it depends on the last question, and joins them. "Where is it?" reuses the last order number.

## Step 5. Let people delete it

One request removes both copies.

```python
def delete(conversation: str, user: str):
    load(conversation, user)  # raises NotYours if it belongs to someone else
    store().delete_conversation(conversation)
    kv().delete(f"chat:{user}:{conversation}")
```

From [`assistant/memory/history.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/memory/history.py#L36-L39)

## Check yourself

<details markdown="1"><summary>Why not send the whole chat to the model every time?</summary>

It gets longer with every message, so each answer costs more and takes longer. Old topics can also confuse the model. Send the newest messages that fit [the budget](/assistant/tokens-and-cost/).

</details>

## Watch out for

Keeping chats forever because it's easy. Decide how long you need them, tell people, and delete them on time.
