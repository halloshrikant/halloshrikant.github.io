---
key: "design"
n: 5
module: "build"
label: "Design the solution"
title: "How to design the simplest thing that works"
goal: "Start with the simplest option and add parts only when a test shows you need them. Many problems don't need an agent at all."
flow: "One prompt|Text in, text out; Add documents|When it needs facts; Fixed steps|When the order is known; An agent|When it must decide"
sources: [{"title": "Building effective agents (Anthropic)", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
related: ["workflows-or-agents", "rag", "ai-agents", "skills-or-something-else", "cost-and-speed"]
aliases: ["architecture", "solution design", "system design"]
description: "Start with the simplest option and add parts only when a test shows you need them. Many problems don't need an agent at all."
image: "/assets/social/fde/design.png"
---
## Step 1. Choose the simplest option

Read down the table and stop at the first row that fits.

<div class="table" markdown="1">

| If the task is | Use | Example |
| --- | --- | --- |
| The same rules every time | Ordinary code | Work out the days left to return |
| Rewriting or sorting text | One model call | Sort emails by topic |
| Answering from documents | [RAG](/learn/rag/) | "What does the warranty cover?" |
| Several steps in a known order | [A workflow](/learn/workflows-or-agents/) | Read, check, reply |
| Steps that depend on what it finds | [An agent](/learn/ai-agents/) | "Sort out this customer's problem" |
| Work for separate teams or systems | [Several agents](/fde/agent-team-patterns/) | Orders team and refunds team |

</div>

## Step 2. Draw the boxes

Show where data comes from, who acts on it and where a person steps in.

{% include flow.html label="First version for our shop" steps="Customer asks|In the usual support inbox; Agent|Understands the question; Order and policy tools|Read only; Person checks|Then sends the reply" %}

## Step 3. Ask what could go wrong

```text
What if the data is missing or old?      Say so, and pass it to a person.
What if the model is wrong?              A person checks before it's sent.
What if a system is down?                Save the question and reply later.
What could it do that can't be undone?   Nothing. This version only reads.
What personal data does it see?          Order details only. No payment data.
```

## Step 4. Write down each big choice

Two sentences are enough: what you chose and why. The customer's team will thank you in a year.

```text
Decision: the agent can read orders but can't change them.
Why: a wrong answer can be corrected. A wrong refund is harder to undo.
```

## Check yourself

<details markdown="1"><summary>Should a model work out how many days are left to return an order?</summary>

No. That is simple arithmetic with a fixed rule, so use code. Let the model understand the question and explain the answer.

</details>

## Watch out for

Starting with several agents because it looks impressive. Each one adds cost, delay and new ways to fail.
