---
key: "orchestration-patterns"
n: 25
group: "multi"
level: "Intermediate"
label: "Orchestration patterns"
title: "Which multi-agent patterns should you know?"
answer: "Most systems use a few simple patterns: a chain, a router, parallel work, a lead with workers, a maker with a checker, or a handoff."
flow: "Understand the work|Fixed or open-ended?; Pick a pattern|The simplest that fits; Set limits|Steps, time and cost; Measure|Is it better than one agent?"
related: ["multi-agent-systems", "workflows-or-agents", "react-and-planning"]
aliases: ["orchestrator", "supervisor", "router", "parallelization", "handoff", "evaluator-optimizer", "agent patterns", "orchestration"]
sources: [{"title": "Building effective agents, Anthropic", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
course: "/fde/agent-team-patterns/"
description: "Most systems use a few simple patterns: a chain, a router, parallel work, a lead with workers, a maker with a checker, or a handoff."
image: "/assets/social/learn/orchestration-patterns.png"
---
**Chain.** Each step feeds the next. Use it when the order is fixed.

{% include flow.html steps="Outline;Draft;Translate" %}

**Router.** One step reads the request and sends it to the right specialist. Use it when requests fall into clear types.

{% include flow.html steps="Request;Router|Billing or technical?;Specialist" %}

**Parallel.** Several agents work at once, and the results are combined. Use it when the parts don't depend on each other.

{% include flow.html steps="Split;Legal, finance and security|All at the same time;Combine" %}

**Lead and workers.** A lead agent decides what's needed and hands out the work. Use it when you can't list the parts in advance.

{% include flow.html steps="Lead|Plans the parts;Workers|One part each;Lead|Checks and combines" %}

**Maker and checker.** One agent writes, another reviews, and they repeat until it passes. Use it when "good" can be described clearly.

{% include flow.html steps="Maker|Writes;Checker|Passes or explains why not;Maker|Improves" %}

**Handoff.** One agent passes the whole conversation to another. Use it when a different specialist should take over.

{% include flow.html steps="Front desk;Refund agent|Now in charge;Customer" %}

## Watch out for

Always set a stop: a maximum number of rounds, a time limit or a budget. Two agents can happily correct each other forever.
