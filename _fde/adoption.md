---
key: "adoption"
n: 19
module: "land"
label: "Adoption and handover"
title: "How to get people using it, then hand it over"
goal: "The job is done when people use the solution without you. Train them, write down how to run it, and show the result in the customer's own numbers."
flow: "Train|With real cases; Write it down|A short runbook; Measure|Against the brief; Share|What you learned"
sources: [{"title": "Forward-deployed engineers (Built In)", "url": "https://builtin.com/articles/forward-deployed-engineers"}, {"title": "Being on-call (Google SRE)", "url": "https://sre.google/sre-book/being-on-call/"}]
related: ["human-in-the-loop", "ai-governance", "observability"]
aliases: ["handover", "training", "runbook", "change management", "adoption", "roi"]
description: "The job is done when people use the solution without you. Train them, write down how to run it, and show the result in the customer's own numbers."
image: "/assets/social/fde/adoption.png"
---
## Step 1. Choose a local expert

Pick someone the team already trusts, not necessarily the most technical. Teach them first and let them teach the others.

## Step 2. Train with real work

Use this week's cases. Show one where the agent is right, one where it's wrong, and how to tell. People trust a tool more when they know its limits.

## Step 3. Write a one-page runbook

```text
What it does:       Answers return questions from orders and the policy.
What it doesn't:    Refunds over 50 without a yes. Exchanges. Phone calls.
How to stop it:     [exact step]. Anyone on the team may do this.
If it's wrong:      Correct the reply, then add the case to cases.jsonl.
If it's slow/down:  Check [dashboard]. Then call [name].
To change a rule:   Edit [file], run uv run 9_evals.py, then release.
Owner:              [name]    Backup: [name]
```

Test it: ask someone who hasn't seen it to stop and restart the agent using only this page.

## Step 4. Report the result

Go back to the brief from [Scope and success](/fde/scope-and-success/) and fill in the numbers.

```text
Main measure:  time to answer    before ___   now ___
Limit:         wrong answers     before ___   now ___
What surprised us:
What we'd do next:
```

Include what didn't work. It makes the rest believable.

## Step 5. Take the lessons back

You've seen things your product team hasn't. Tell them:

- what you had to build that the product should do
- what every customer will ask for
- what you could turn into a template for the next one

## Check yourself

<details markdown="1"><summary>It works well, but only two of ten people use it. What now?</summary>

Watch the other eight work. Often it's one extra click, a missing login or one bad early answer. Fix that before you add features.

</details>

## Watch out for

Becoming the only person who can run it. If you can't take a holiday, it isn't handed over.
