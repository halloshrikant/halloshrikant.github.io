---
key: "capstone"
n: 20
module: "land"
label: "Your own project"
title: "Build your own project and show it"
goal: "Use the whole course once on a problem you know. One finished project, explained clearly, shows more than a list of courses."
flow: "Choose|A problem you know; Build|A small version; Test|With real cases; Show|Code and a short story"
sources: [{"title": "Code for this course", "url": "https://github.com/halloshrikant/multi-agent-a2a-mcp"}, {"title": "AI agent from scratch", "url": "https://github.com/halloshrikant/ai-agent-from-scratch"}]
related: ["evals", "multi-agent-systems", "ai-agents"]
aliases: ["project", "portfolio", "interview", "practice", "capstone", "fde interview questions"]
description: "Use the whole course once on a problem you know. One finished project, explained clearly, shows more than a list of courses."
image: "/assets/social/fde/capstone.png"
---
## Step 1. Choose a problem close to you

Pick something you can watch for yourself: a club's bookings, a friend's invoices, your team's support questions. Use made-up data if the real data is private.

## Step 2. Fork the code

[Fork the course repo](https://github.com/halloshrikant/multi-agent-a2a-mcp/fork), then change three files:

1. `shop/mcp_server.py`: your data and tools
2. `shop/orders_agent.py`: your agent's skill and steps
3. `cases.jsonl`: ten real questions with the right answers

## Step 3. Work through the checklist

```text
[ ] The problem in one sentence, agreed with someone who has it
[ ] A one-page brief with a number to beat
[ ] A diagram with four or five boxes
[ ] One or two tools, read only
[ ] One agent that works from start to finish
[ ] A second agent, only if the first one needs it
[ ] Ten test cases that pass
[ ] A check in code before anything that can't be undone
[ ] One person has used it while you watched
[ ] A one-page runbook
```

## Step 4. Tell the story

Write it up in five short parts: the problem, what you built, one hard choice, the result, and what you'd change. Put the diagram at the top.

## Step 5. Practise the questions

Try each one out loud before you open it.

<details markdown="1"><summary>A customer wants an AI agent but can't say what for. What do you do in the first week?</summary>

Watch people work, ask about the last time something went wrong, and draw the process. Come back with two or three possible uses, scored by value, data and risk.

</details>

<details markdown="1"><summary>When would you use several agents instead of one?</summary>

When the work belongs to different teams or systems, needs different permissions, or can run at the same time. Otherwise one agent is simpler and cheaper.

</details>

<details markdown="1"><summary>Your agent is right most of the time. The customer wants to launch. Do you?</summary>

It depends on the mistakes. Look at what happens when it's wrong, who notices and whether it can be undone. You could launch with a person checking each reply.

</details>

<details markdown="1"><summary>How do agents from two companies work together safely?</summary>

Each publishes an agent card. Each checks tokens made for it, with narrow permissions. Neither trusts the other's text as instructions, and both keep a trace.

</details>

<details markdown="1"><summary>Tell me about a time a project went wrong.</summary>

Use a real one. Say what you noticed, what you did and what you changed afterwards. Don't blame the customer.

</details>

## Watch out for

Making it too big. A finished small project beats an ambitious one that never runs.
