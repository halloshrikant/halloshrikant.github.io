---
key: "guardrails"
n: 27
group: "safety"
level: "Beginner"
label: "AI guardrails"
title: "What are AI guardrails?"
answer: "Guardrails are checks around a model that block or fix unsafe, private or off-topic content on the way in and on the way out."
flow: "Input check|Private data? Off topic?; Model|Writes an answer; Output check|Safe and supported?; User|Or a safe fallback"
related: ["agent-guardrails", "prompt-injection", "data-privacy", "hallucinations"]
aliases: ["content filter", "moderation", "input validation", "output validation", "AI safety"]
sources: [{"title": "OWASP Top 10 for LLM applications", "url": "https://genai.owasp.org/llm-top-10/"}, {"title": "Guardrails, OpenAI Agents SDK", "url": "https://openai.github.io/openai-agents-python/guardrails/"}]
description: "Guardrails are checks around a model that block or fix unsafe, private or off-topic content on the way in and on the way out."
image: "/assets/social/learn/guardrails.png"
---
## What to check

| On the way in | On the way out |
|---|---|
| Personal or secret data | Personal or secret data |
| Attempts to override the rules | Harmful content |
| Topics you don't cover | Claims with no source |
| Very long input | The wrong format |

## Three kinds of check

1. **Rules,** such as a pattern for card numbers. Fast, cheap and predictable.
2. **Small classifiers,** trained to spot one thing, such as abuse.
3. **A second model** that judges the answer. Flexible, but slower and not always right.

Use rules where you can, and a model where you need judgement.

## Watch out for

- **Blocking good requests.** Count how often you stop someone who did nothing wrong.
- **A dead end.** Tell people what they can do next, not just "I can't help with that".
- **False comfort.** Guardrails lower risk and don't remove it. Limits on what the system can reach matter more.

If your system can take actions, read about [agent guardrails](/learn/agent-guardrails/) too.
