---
key: "create-a-skill"
n: 2
group: "skills"
level: "Beginner"
label: "Create your first skill"
title: "How do you create a skill?"
answer: "Make a folder, add a SKILL.md file with a name, a description and clear steps, then put it where your agent looks for skills."
flow: "Pick one job|Something you repeat; Write SKILL.md|What, when and how; Save the folder|Where your agent looks; Try it|Then improve the steps"
related: ["agent-skills", "skills-or-something-else", "evals"]
aliases: ["write a skill", "skill builder", "skill template", "SKILL.md example"]
sources: [{"title": "Agent Skills specification", "url": "https://agentskills.io/specification"}, {"title": "A real skill you can copy", "url": "https://github.com/halloshrikant/home-repo-template/tree/main/skills"}]
description: "Make a folder, add a SKILL.md file with a name, a description and clear steps, then put it where your agent looks for skills."
image: "/assets/social/learn/create-a-skill.png"
---
## Build one now

Pick an example or write your own. The file updates as you type.

{% include skill-builder.html %}

## Where to put it

| Tool | Folder in your project |
|---|---|
| Claude Code | `.claude/skills/your-skill-name/SKILL.md` |
| Codex | `.agents/skills/your-skill-name/SKILL.md` |

Other tools use their own folders, so check their documentation. The folder name must match the name in the file.

## Write a description that works

The agent decides whether to open a skill from its description, so this line matters most. Say what the skill does and when to use it.

- **Too vague:** "Helps with meetings."
- **Clear:** "Turns meeting notes into a summary with decisions and actions. Use when the user shares notes or a transcript."

## Use it

Ask for the job clearly: "Summarise this meeting", then your notes. If you only paste notes and ask for nothing, the agent may answer without opening the skill.

You can also call a skill by name. Type `/meeting-notes` in Claude Code or `$meeting-notes` in Codex.

## Improve it

1. Ask for the job in your own words, without naming the skill. Did the agent open it? If not, improve the description.
2. Check the result. If something is wrong, make that step clearer.
3. Keep it short. Move long reference material into a separate file.
