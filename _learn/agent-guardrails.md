---
key: "agent-guardrails"
n: 28
group: "safety"
level: "Intermediate"
label: "Agent guardrails"
title: "How are agent guardrails different?"
answer: "A chatbot can say something wrong. An agent can do something wrong. Agent guardrails control its actions as well as its words."
flow: "Agent wants to act|\"Refund 900\"; Policy check|Allowed for this user?; Limit check|Over the limit; Person approves|Then it runs"
related: ["guardrails", "human-in-the-loop", "prompt-injection", "tool-calling"]
aliases: ["agent safety", "permissions", "least privilege", "sandbox", "tool guardrails", "agent security"]
sources: [{"title": "OWASP Top 10 for agentic applications", "url": "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/"}]
course: "/fde/agent-auth/"
description: "A chatbot can say something wrong. An agent can do something wrong. Agent guardrails control its actions as well as its words."
image: "/assets/social/learn/agent-guardrails.png"
---
## Six controls that matter

1. **Least access.** Give the agent only the tools this job needs. Prefer read-only.
2. **The user's own rights.** An agent working for Priya can see what Priya can see, and no more.
3. **Checks on every action.** Your code validates the tool, the inputs and the limits before anything runs.
4. **Approval for risky steps.** A [person decides](/learn/human-in-the-loop/) on payments, deletions and messages to outsiders.
5. **A sandbox.** Code the model writes runs in an isolated place, without your passwords or open internet access.
6. **A stop.** Limit steps, time and spending, and have a way to switch it off.

## Where to put them

In code, outside the model. A prompt can say "never refund more than 100". Only your refund function can guarantee it.

## Watch out for

Look at tools in combination. Reading private files is fine. Sending email is fine. An agent that does both can leak those files.
