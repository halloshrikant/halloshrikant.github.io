---
key: "skills-or-something-else"
n: 3
group: "skills"
level: "Beginner"
label: "Skill, tool, MCP or AGENTS.md?"
title: "Skill, tool, MCP or AGENTS.md: which do you need?"
answer: "A skill teaches the agent how to do a job. A tool lets it take an action. MCP is a standard way to connect tools. AGENTS.md holds the rules for one project."
flow: "AGENTS.md|Always true here; Skill|How to do this job; Tool|Take this action; MCP|Connect to that system"
tone: "plain"
related: ["agent-skills", "tool-calling", "mcp"]
aliases: ["skills vs mcp", "skills vs tools", "AGENTS.md", "CLAUDE.md", "plugins"]
sources: [{"title": "AGENTS.md", "url": "https://agents.md/"}, {"title": "Agent Skills", "url": "https://agentskills.io/"}, {"title": "Model Context Protocol", "url": "https://modelcontextprotocol.io/"}]
description: "A skill teaches the agent how to do a job. A tool lets it take an action. MCP is a standard way to connect tools. AGENTS.md holds the rules for one project."
image: "/assets/social/learn/skills-or-something-else.png"
---
| You want to say | Use |
|---|---|
| "Run the tests with this command in this project" | `AGENTS.md` |
| "Write our release notes in this format" | A skill |
| "Look up this customer's order" | A tool |
| "Use the tools our ticket system provides" | MCP |

They work together. A "weekly report" skill can explain the steps, while tools connected through MCP fetch the numbers.

## A simple way to choose

1. Does the agent need to know it for **every** task? Put it in `AGENTS.md`, and keep that file short.
2. Is it know-how for **some** tasks? Make a skill.
3. Does the agent need to **reach or change** something? Give it a tool.

## Watch out for

Instructions are not a security control. "Never delete records" in a skill is a request that a model can miss. If something must not happen, don't give the agent a tool that can do it.
