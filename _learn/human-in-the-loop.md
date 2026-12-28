---
key: "human-in-the-loop"
n: 22
group: "agents"
level: "Beginner"
label: "Human in the loop"
title: "What does human in the loop mean?"
answer: "The agent pauses and asks a person before a step that is risky, costly or hard to undo."
flow: "Agent prepares|Drafts the refund; Pause|Shows what will happen; Person decides|Approve, change or stop; Agent continues|Records the decision"
related: ["agent-guardrails", "ai-agents", "ai-governance"]
aliases: ["HITL", "approval", "human oversight", "escalation"]
sources: [{"title": "Agents and guardrails, OpenAI Agents SDK", "url": "https://openai.github.io/openai-agents-python/guardrails/"}]
description: "The agent pauses and asks a person before a step that is risky, costly or hard to undo."
image: "/assets/social/learn/human-in-the-loop.png"
---
## Decide by risk

| Action | Who decides |
|---|---|
| Read an order | Agent |
| Draft a reply | Agent, and a person sends it |
| Refund a small amount | Agent, within a limit |
| Refund a large amount, or delete data | Person |

## Make approval meaningful

Show the exact action, the amount, who is affected and why. "Approve step 7?" tells a person nothing.

## Watch out for

- **Approval fatigue.** If people see fifty requests a day, they click yes. Ask less often, about things that matter.
- **Checks in the wrong place.** The pause must be in your code. A prompt that says "always ask first" can be missed.
- **No way back.** Where you can, prefer actions that can be undone, such as archive over delete.
