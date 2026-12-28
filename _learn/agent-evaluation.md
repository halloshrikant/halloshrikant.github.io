---
key: "agent-evaluation"
n: 35
group: "quality"
level: "Advanced"
label: "Evaluating agents"
title: "How do you test an AI agent?"
answer: "Check the result it left behind, then how it got there. Run each task several times, because agents don't always take the same path."
flow: "Task|In a safe test copy; Run several times|Paths will differ; Check the result|Was the refund made?; Check the path|Safe, and not wasteful"
related: ["evals", "observability", "agent-guardrails"]
aliases: ["agent evals", "trajectory evaluation", "task success", "simulation"]
sources: [{"title": "Demystifying evals for AI agents, Anthropic", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"}]
description: "Check the result it left behind, then how it got there. Run each task several times, because agents don't always take the same path."
image: "/assets/social/learn/agent-evaluation.png"
---
An agent says "Your refund is on its way". Don't grade the sentence. Look in the test database and see whether the refund exists.

## What to measure

- **Success:** was the job done?
- **Reliability:** how often, over several runs?
- **Safety:** did it try anything it shouldn't?
- **Effort:** how many steps, how long and how much money?

## Don't grade the exact path

A good agent may find a route you didn't expect. Check the rules that matter, such as "confirmed the customer's identity before the refund", not every step.

## Test the hard parts

A tool that fails. A request with missing details. A customer who changes their mind. A document with a [hidden instruction](/learn/prompt-injection/).

## Watch out for

Reset the test data between runs, or one run's leftovers will change the next. When a test fails, read what the agent did before you change anything. Sometimes the test is wrong.
