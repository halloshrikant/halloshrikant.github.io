---
key: "tokens-and-cost"
n: 9
module: "memory"
label: "Tokens and cost"
title: "Tokenomics: control tokens, limits and cost"
goal: "Models charge for text in small units called tokens. Plan how many you send, limit how many each person uses, and measure what it costs."
flow: "Plan|Set a budget; Fit|Best facts first; Limit|For each person; Measure|The real count"
code: ["assistant/tokens/budget.py", "assistant/tokens/prices.yaml", "assistant/config.py"]
related: ["cost-and-speed", "context-window", "context-engineering"]
aliases: ["tokenomics", "token usage", "token limit", "token optimization", "optimisation", "budget", "price"]
sources: [{"title": "Token counting (Claude)", "url": "https://platform.claude.com/docs/en/build-with-claude/token-counting"}, {"title": "Claude pricing", "url": "https://platform.claude.com/docs/en/about-claude/pricing"}]
description: "Models charge for text in small units called tokens. Plan how many you send, limit how many each person uses, and measure what it costs."
image: "/assets/social/assistant/tokens-and-cost.png"
---
## Step 1. Learn the four numbers

<div class="table" markdown="1">

| Number | What it means | Our setting |
| --- | --- | --- |
| Input budget | The most we choose to send for one answer | `INPUT_BUDGET` |
| Output limit | The most the model may write | `OUTPUT_LIMIT` |
| Daily limit | The most one person may use in a day | `DAILY_TOKENS` |
| Context window | The most the model can handle at all | Set by the model |

</div>

A token is a piece of a word. Each model splits text in its own way, so you can't know the exact count from the text alone. Estimate before the call, then use the count the model sends back.

## Step 2. Fit the best things first

The question always goes. Then the best sources, then the newest messages, until the budget is full.

```python
left = limit - estimate(question)
kept_sources, kept_history = [], []
for source in sources:  # best first
    if (size := estimate(source["text"])) <= left:
        kept_sources.append(source)
        left -= size
for message in reversed(history):  # newest first
    if (size := estimate(message["text"])) > left:
        break
    kept_history.insert(0, message)
    left -= size
while kept_history and kept_history[0]["role"] != "user":  # a chat must start with the user
```

From [`assistant/tokens/budget.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/tokens/budget.py#L23-L34)

## Step 3. Stop before you pay

The daily limit is checked before any model runs. The counter lives in Redis, so it works across several servers.

```python
def over_limit(user: str) -> bool:
    return used_today(user) >= DAILY_TOKENS


def record(user: str, tokens: int):
    kv().add(_today(user), tokens, 2 * 24 * 60 * 60)
```

From [`assistant/tokens/budget.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/tokens/budget.py#L58-L63)

## Step 4. Work out the cost

Input and output have different prices, so count them separately.

```python
price = _prices().get(model, {"input": 0, "output": 0})
return (input_tokens * price["input"] + output_tokens * price["output"]) / 1_000_000
```

From [`assistant/tokens/budget.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/tokens/budget.py#L46-L47)

Prices change. Keep them in one file, `prices.yaml`, and check them against the provider's price page.

## Step 5. Use fewer tokens

Try these in order. Measure after each one.

1. Reuse saved answers.
2. Don't use a model for facts you can look up.
3. Send fewer, better pieces with reranking.
4. Send only the newest messages.
5. Send easy questions to a smaller model.
6. Ask for short answers.
7. Use the provider's prompt cache for long instructions that repeat.

## Check yourself

<details markdown="1"><summary>Your bill doubled but the number of users didn't. Where do you look?</summary>

Look at tokens for each question in your traces. Usually the prompt grew: longer chats, more pieces, or longer instructions. Then check whether more questions went to the large model.

</details>

## Watch out for

Cutting tokens without testing the answers. Run [the evaluation](/assistant/evaluation/) before and after, so you know what the saving cost you.
