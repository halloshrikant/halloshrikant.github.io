---
key: "multi-agent-systems"
n: 24
group: "multi"
level: "Intermediate"
label: "Multi-agent systems"
title: "What is a multi-agent system?"
answer: "Several AI agents share a job, each with its own role, tools and context. It helps when work can be split, and adds cost and complexity when it can't."
flow: "Lead agent|Splits the job; Specialists|Each does one part; Lead agent|Combines the results; Answer|One clear reply"
related: ["orchestration-patterns", "workflows-or-agents", "a2a", "agent-guardrails"]
aliases: ["multi agent", "subagents", "agent team", "swarm", "crew"]
sources: [{"title": "How we built our multi-agent research system, Anthropic", "url": "https://www.anthropic.com/engineering/multi-agent-research-system"}]
course: "/fde/delegation/"
description: "Several AI agents share a job, each with its own role, tools and context. It helps when work can be split, and adds cost and complexity when it can't."
image: "/assets/social/learn/multi-agent-systems.png"
---
## Good reasons to split

- **Parallel work.** Five companies can be researched at the same time.
- **Clean context.** One agent reads 200 pages and passes back half a page.
- **Separate access.** The agent that reads outside email has no access to payments.

## Weak reasons

- It mirrors your org chart
- The single agent has a poor prompt. Fix that first.

## Watch out for

- **Lost information.** Each handover is a summary, and details drop out. Say exactly what must be passed on.
- **Conflicting work.** Two agents that edit the same thing make different choices. Give each part one owner.
- **Cost.** Every agent uses its own tokens, so the total can be far higher than for one agent.
- **Harder to debug.** Record who did what from the first day. See [observability](/learn/observability/).

Try one agent with good tools first, and measure it. Then you'll know whether more agents help.
