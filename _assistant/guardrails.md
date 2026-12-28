---
key: "guardrails"
n: 15
module: "safety"
label: "Guardrails"
title: "Add input and output guardrails to an AI assistant"
goal: "Check every message on the way in and every answer on the way out. Stop what you can, and never rely on these checks alone."
flow: "Message in|Hide, stop or pass; Facts|Marked as information; Answer|Does it match the facts?; Message out|Hide again"
code: ["assistant/safety/guardrails.py"]
related: ["guardrails", "prompt-injection", "hallucinations"]
aliases: ["guardrail", "pii", "prompt injection", "jailbreak", "grounding", "content safety", "presidio"]
sources: [{"title": "OWASP Top 10 for LLM applications", "url": "https://genai.owasp.org/llm-top-10/"}, {"title": "Reduce prompt injection (Claude)", "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks"}]
description: "Check every message on the way in and every answer on the way out. Stop what you can, and never rely on these checks alone."
image: "/assets/social/assistant/guardrails.png"
---
## Step 1. Check what comes in

```python
def check_input(text: str) -> tuple[str, str | None]:
    """Return the safe text, and a reason if we should stop here."""
    if len(text) > MAX_LENGTH:
        return "", f"Please keep your message under {MAX_LENGTH} characters."
    if OVERRIDE.search(text):
        return hide_private(text), "I can't change how I work, but I'm happy to help with orders, delivery and returns."
    return hide_private(text), None
```

From [`assistant/safety/guardrails.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/safety/guardrails.py#L29-L35)

This runs first, so a card number never reaches the database, the model or the traces. Try sending `4242 4242 4242 4242`, a test number.

## Step 2. Hide the right things

Order numbers and card numbers are both just digits. Real card numbers pass a simple sum called the Luhn check, so we use it before we hide anything.

```python
def hide_private(text: str) -> str:
    text = CARD.sub(lambda m: "[card number hidden]" if is_card(m[0]) else m[0], text)
    return EMAIL.sub("[email hidden]", text)
```

From [`assistant/safety/guardrails.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/safety/guardrails.py#L24-L26)

## Step 3. Check the answer against the facts

```python
said = words(answer)
facts = words(" ".join(s["text"] for s in sources))
# A number that isn't in the sources is a clear sign of a made-up fact.
if any(w.isdigit() and w not in facts for w in said):
    return 0.0
return len(said & facts) / len(said) if said else 1.0
```

From [`assistant/safety/guardrails.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/safety/guardrails.py#L44-L49)

If the answer has a number that isn't in the source, something is wrong, and we don't send it. This check is simple and can't judge meaning. For more, use a small model or a tool made for it.

## Step 4. Put each check in the right place

<div class="table" markdown="1">

| Risk | First line | What really protects you |
| --- | --- | --- |
| "Ignore your instructions" | Pattern check | The policy: the agent can't reach the data anyway |
| Private details in a message | Hide them | Not storing what you don't need |
| Made-up facts | Compare with the source | Good search, and saying "I don't know" |
| Someone else's order | None | An owner check in code |

</div>

## Check yourself

<details markdown="1"><summary>Someone writes the attack in another language and gets past the pattern. Is the data safe?</summary>

Yes, if permissions are checked in code. The attack can change what the model says, but not what this person is allowed to read.

</details>

## Watch out for

Trusting one guardrail. Patterns miss things, and models make mistakes. Use several layers, and put the strongest one, permissions, outside the model.
