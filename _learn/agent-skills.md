---
key: "agent-skills"
n: 1
group: "skills"
level: "Beginner"
label: "What a skill is"
title: "What are agent skills?"
answer: "A skill is a folder of instructions that teaches an AI agent how to do one job your way. The agent opens it only when the job comes up."
flow: "Your request|\"Summarise this meeting\"; Agent checks its skills|Reads names and descriptions; Opens the match|Loads the full instructions; Follows them|In the format you chose"
related: ["create-a-skill", "skills-or-something-else", "context-engineering"]
aliases: ["SKILL.md", "agent skill", "claude skills", "codex skills"]
sources: [{"title": "Agent Skills specification", "url": "https://agentskills.io/specification"}, {"title": "Skills in Claude Code", "url": "https://code.claude.com/docs/en/skills"}, {"title": "Skills in Codex", "url": "https://developers.openai.com/codex/skills"}]
description: "A skill is a folder of instructions that teaches an AI agent how to do one job your way. The agent opens it only when the job comes up."
image: "/assets/social/learn/agent-skills.png"
---
If you keep pasting the same instructions into a chat, you have found your first skill. Write them down once, and the agent uses them whenever they fit.

## What's inside

Only one file is required:

```text
meeting-notes/
  SKILL.md        what to do, and when
  scripts/        optional: code the agent can run
  references/     optional: longer documents
  assets/         optional: templates and files
```

`SKILL.md` starts with a name and a description. Plain instructions follow.

## Why it works well

An agent can have many skills without reading them all. At the start it sees only each name and description. It opens the full instructions when one matches, and the extra files only if it needs them. This is called progressive disclosure.

Skills follow an open format, so the same folder can work in different tools. Each tool looks for skills in its own location.

## Watch out for

A skill can include code that the agent runs. Read a skill from someone else before you install it, as you would any other program.
