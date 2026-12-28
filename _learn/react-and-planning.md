---
key: "react-and-planning"
n: 21
group: "agents"
level: "Intermediate"
label: "ReAct and planning"
title: "How do agents plan their work?"
answer: "Some agents decide one step at a time (ReAct). Others write a plan first and then follow it. Many do both."
flow: "Goal|\"Plan a team offsite\"; Plan|Dates, venue, budget; Do a step|See what happens; Adjust|Change the plan if needed"
related: ["ai-agents", "reasoning-models", "orchestration-patterns"]
aliases: ["ReAct", "plan and execute", "reflection", "task decomposition", "planning"]
sources: [{"title": "ReAct paper", "url": "https://arxiv.org/abs/2210.03629"}]
description: "Some agents decide one step at a time (ReAct). Others write a plan first and then follow it. Many do both."
image: "/assets/social/learn/react-and-planning.png"
---
| | One step at a time (ReAct) | Plan first |
|---|---|---|
| How | Think, act, look, repeat | List the steps, then do them |
| Good for | Short jobs, surprises | Long jobs with many parts |
| Risk | Loses sight of the goal | Sticks to a plan that no longer fits |

ReAct is short for "reasoning and acting". The research paper showed that mixing the two worked better than doing either alone on the tasks it tested.

## Add a check

A third idea is reflection: the agent reviews its own result and tries again. It works best with a real signal, such as a failing test. Asking a model "are you sure?" with nothing new to look at is much weaker.

## Watch out for

For important work, show the plan to a person before it runs. Fixing a plan is far cheaper than undoing its results.
