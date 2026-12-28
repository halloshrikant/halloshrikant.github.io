---
key: "reasoning-models"
n: 10
group: "basics"
level: "Intermediate"
label: "Reasoning models"
title: "What is a reasoning model?"
answer: "A reasoning model works through a problem before it answers. That helps with hard, multi-step tasks, but takes more time and usually costs more."
flow: "Question|Needs several steps; Thinking|Tries, checks, corrects; Answer|After the work is done"
related: ["large-language-models", "react-and-planning", "cost-and-speed"]
aliases: ["thinking model", "chain of thought", "CoT", "extended thinking", "test-time compute"]
sources: [{"title": "Chain-of-thought prompting paper", "url": "https://arxiv.org/abs/2201.11903"}]
description: "A reasoning model works through a problem before it answers. That helps with hard, multi-step tasks, but takes more time and usually costs more."
image: "/assets/social/learn/reasoning-models.png"
---
Ask someone for 17 × 24 and they'll do better with a moment to work it out. The same is true of models. Researchers found that large models solved more problems when they wrote out the steps, and reasoning models are now trained to do this.

## Use one for

Maths, planning, difficult code, comparing options with several conditions, and agents that must choose between many actions.

## Skip it for

Simple sorting, short rewrites and quick lookups. The extra thinking adds waiting time and cost, with little to gain.

Many models now let you set how much effort to spend, so you may not need a separate model.

## Watch out for

The reasoning you see may be a summary, and it doesn't always reflect how the model reached its answer. Check the answer itself.
