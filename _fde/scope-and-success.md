---
key: "scope-and-success"
n: 4
module: "discover"
label: "Scope and success"
title: "How to choose a first project and agree what success means"
goal: "Pick one small use case with clear value, available data and low risk. Agree on the numbers before you write any code."
flow: "List|Possible use cases; Score|Value, data and risk; Choose one|The smallest useful piece; Agree|A one-page brief"
sources: [{"title": "Define success criteria (Claude docs)", "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"}, {"title": "AI Risk Management Framework (NIST)", "url": "https://www.nist.gov/itl/ai-risk-management-framework"}]
related: ["evals", "cost-and-speed", "ai-governance"]
aliases: ["scoping", "success metrics", "kpi", "use case", "proposal", "brief"]
description: "Pick one small use case with clear value, available data and low risk. Agree on the numbers before you write any code."
image: "/assets/social/fde/scope-and-success.png"
---
## Step 1. Score each idea

Give each idea 1 to 3 points in each column. More is better.

<div class="table" markdown="1">

| Idea | Value | Data is ready | Low risk if wrong | Total |
| --- | --- | --- | --- | --- |
| Answer "Can I return this?" | 3 | 3 | 3 | **9** |
| Issue refunds | 3 | 3 | 1 | 7 |
| Predict next month's returns | 2 | 1 | 2 | 5 |

</div>

Start with the top one. Refunds move money, so they come second, after the team trusts the first version.

## Step 2. Agree on numbers

Choose one main measure and one limit that must not get worse. Measure both **before** you start, or you can't show that anything changed.

- **Main measure:** time from question to answer
- **Limit:** wrong answers, checked by the support team

## Step 3. Write a one-page brief

```text
Problem:        Customers wait until the next day to hear if they can return an order.
First version:  Answers return questions for orders already in the system.
Not included:   Refunds, exchanges, phone calls.
Users:          Two support staff first, then the whole team.
Main measure:   Time to answer. Today: ___  Goal: ___
Limit:          Wrong answers stay at or below today's level: ___
Data needed:    Read-only access to orders and the return policy.
Who decides:    [name] approves the launch. [name] can stop it at any time.
Stop if:        We can't reach the goal by [date].
```

Leave nothing blank when you send it. Empty lines are the questions to settle first.

## Step 4. Get a clear yes

Go through the brief with the person who decides. Ask, "If we hit these numbers, will you launch it?" If the answer is no, find out what's missing now.

## Check yourself

<details markdown="1"><summary>The customer wants refunds, exchanges and phone calls in the first version. What do you say?</summary>

Agree that they matter and put them in order. A small version that works earns trust and shows what to change before you build the rest.

</details>

## Watch out for

"Make it better" as a goal. If you can't measure it, no one can tell when you're finished.
