---
key: "llm-as-a-judge"
n: 33
group: "quality"
level: "Intermediate"
label: "LLM as a judge"
title: "Can one AI model grade another?"
answer: "Yes. An LLM judge scores answers against rules you write. It's fast, but it has biases, so check it against people first."
flow: "Question and answer|What to grade; Clear rules|One thing at a time; Judge model|Pass or fail, with a reason; Compare with people|Do they agree?"
related: ["evals", "rag-evaluation", "agent-evaluation"]
aliases: ["LLM judge", "model grader", "autograder", "G-Eval", "AI evaluator"]
sources: [{"title": "Judging LLM-as-a-Judge paper", "url": "https://arxiv.org/abs/2306.05685"}]
description: "Yes. An LLM judge scores answers against rules you write. It's fast, but it has biases, so check it against people first."
image: "/assets/social/learn/llm-as-a-judge.png"
---
## A good judge prompt

> **Weak:** Rate this answer from 1 to 10.

> **Better:** Does the answer state the correct return period from the policy below? Reply PASS or FAIL, then give one sentence explaining why.

Ask one question at a time. Pass or fail is easier to agree on than the difference between a 6 and a 7.

## Known biases

Research has found that judges can prefer:

- The answer shown first
- The longer answer
- Answers written by the same model

Swap the order and compare, and tell the judge that length doesn't matter.

## Can you trust it?

Have people grade a sample, then compare. Where the judge disagrees, make the rules clearer. Repeat this when you change the judge model.

## Watch out for

Don't use a judge for things code can check. A model isn't needed to see whether a total is right.
