---
key: "intent-classifier"
n: 10
module: "decide"
label: "Intent classifier"
title: "Build an intent classifier without training a model"
goal: "Work out what the user wants before you spend anything on an answer. A few example questions are enough to begin."
flow: "Question|In their words; Compare|With your examples; Sure?|Go to the agent; Not sure?|Ask them"
code: ["assistant/brain/intent.py", "assistant/brain/intents.yaml"]
related: ["embeddings", "tool-calling", "workflows-or-agents"]
aliases: ["intent", "classification", "nlu", "router", "semantic router", "clarify"]
sources: [{"title": "Semantic Router", "url": "https://github.com/aurelio-labs/semantic-router"}, {"title": "Routing (Building effective agents)", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
description: "Work out what the user wants before you spend anything on an answer. A few example questions are enough to begin."
image: "/assets/social/assistant/intent-classifier.png"
---
## Step 1. Write examples, not rules

Give each intent a name and a few questions real people ask.

```yaml
store:
  - What time do you open?
  - Are you open on Sunday?
  - Where is your shop?
  - What is your phone number?
```

From [`assistant/brain/intents.yaml`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/brain/intents.yaml#L19-L23)

## Step 2. Find the closest example

The question and the examples become embeddings. The closest example wins, but only if it's close enough.

```python
def classify(text: str) -> tuple[str, float]:
    vector = embed_question(text)
    name, score = max(((name, similarity(vector, v)) for name, v in _examples()), key=lambda pair: pair[1])
    return (name if score >= SURE else "unclear"), round(score, 2)
```

From [`assistant/brain/intent.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/brain/intent.py#L31-L34)

## Step 3. Handle real messages

People don't write one tidy question at a time.

<div class="table" markdown="1">

| They write | What we do |
| --- | --- |
| "Where is order 1042 and can I return it?" | Split it into two intents |
| "What about headphones?" | Join it with the last question |
| "banana" | Ask what they mean |
| "I want to talk to a person" | Pass the chat on, with no model |

</div>

```python
if last and name not in ("greeting", "person") and (name == "unclear" or FOLLOW_UP.search(part)):
    name, part = last["info"]["intents"][0], f"{asked_before} {part}"
```

From [`assistant/brain/intent.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/brain/intent.py#L45-L46)

## Step 4. Know when to use something else

- **Many similar intents:** train a small classifier on real, labelled questions.
- **Meaning that needs reasoning:** ask a small language model to choose from your list. It costs a little for each question.

## Check yourself

<details markdown="1"><summary>"Is water damage covered?" came back as "unclear". What do you do?</summary>

Add an example like "Is accidental damage covered?" to the right intent, then run the evaluation to check that nothing else changed. This happened while we built the project.

</details>

## Watch out for

Guessing when you aren't sure. A short question back to the user is better than a confident answer to the wrong question.
