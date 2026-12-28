---
key: "complete-flow"
n: 1
module: "start"
label: "The complete flow"
title: "How a complete AI assistant works, step by step"
goal: "One question passes through nine steps before the answer comes back. See them all on one page, then open the lesson for any step."
flow: "Check|Is it safe?; Understand|What do they want?; Find|Ask the right agent; Answer|Check it, then send"
diagram: "assistant"
code: ["assistant/flow.py"]
related: ["rag", "multi-agent-systems", "orchestration-patterns"]
aliases: ["conversational ai", "chatbot", "architecture", "end to end", "full flow"]
sources: [{"title": "Building effective agents (Anthropic)", "url": "https://www.anthropic.com/engineering/building-effective-agents"}, {"title": "A2A protocol", "url": "https://a2a-protocol.org/latest/"}]
description: "One question passes through nine steps before the answer comes back. See them all on one page, then open the lesson for any step."
image: "/assets/social/assistant/complete-flow.png"
---
## Step 1. Follow one question

A customer writes: **"Where is order 1043 and how much is express delivery?"** Here is what happens.

<div class="table" markdown="1">

| Step | What happens | In this example |
| --- | --- | --- |
| 1. Check the message | Hide private details, stop attempts to change the rules | Safe to continue |
| 2. Load the chat | Get earlier messages from the cache or the database | A new chat |
| 3. Understand the intent | Work out what they want | Two things: an order, and delivery costs |
| 4. Saved answer? | Reuse an answer someone already got | Skipped, because an order is personal |
| 5. Choose the model | Small for easy questions, large for hard ones | Large, because there are two questions |
| 6. Orchestrator | Find the agents, ask OPA if it's allowed, run them together | Orders agent and knowledge agent |
| 7. Combine | Turn two replies into one answer | Order first, then the price |
| 8. Check the answer | Hide private details again | Nothing to hide |
| 9. Save and measure | Store the chat, count tokens and cost | Shown on the dashboard |

</div>

## Step 2. See it in code

The whole flow is one file. Each step calls one module, so you can change a part without touching the rest.

```python
with step("5. Choose the model") as s:
    model, why = router.choose_model(question, wants)
    s.detail = f"{model}: {why}"
```

From [`assistant/flow.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/flow.py#L82-L84)

## Step 3. Learn the two big ideas

1. **Do the cheap checks first.** Safety, intent and saved answers come before the language model, because the model is usually the slowest and most expensive step.
2. **Use a model only where you need one.** The orders agent has no model at all. Looking up an order is a job for normal code.

## Check yourself

<details markdown="1"><summary>Why does the policy check come before the agent runs, and not after?</summary>

After is too late. The agent would already have read the private data. Checking first means it is never read.

</details>

## Watch out for

Building all nine steps on day one. Start with one agent and the safety checks. Add each other part when you have the problem it solves.
