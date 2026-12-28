---
key: "prompt-engineering"
n: 6
group: "basics"
level: "Beginner"
label: "Prompt engineering"
title: "How do you write a good prompt?"
answer: "Say what you want, who it's for and what a good answer looks like. Then add the information the model needs to get there."
flow: "Task|What to do; Context|Who and why; Example|What good looks like; Format|Length and layout"
related: ["context-engineering", "create-a-skill", "large-language-models"]
aliases: ["prompting", "few-shot", "system prompt", "prompt template"]
sources: [{"title": "Chain-of-thought prompting paper", "url": "https://arxiv.org/abs/2201.11903"}]
description: "Say what you want, who it's for and what a good answer looks like. Then add the information the model needs to get there."
image: "/assets/social/learn/prompt-engineering.png"
---
Imagine handing the task to a capable new colleague who knows nothing about your work. What would they ask? Put the answers in your prompt.

## Before and after

> **Before:** Write about our new return policy.

> **After:** Write an email to customers about our new return policy. They now have 30 days, not 14. Keep it under 100 words, friendly and clear. Start with the change.

## Techniques worth knowing

- **Show an example.** One good sample often explains more than a paragraph of rules. This is called few-shot prompting.
- **Separate the parts.** Use headings or labels so the model can tell your instructions from your document.
- **Say what to do when unsure.** For example: "If the document doesn't say, reply 'not found'."

## Watch out for

One good result doesn't prove a prompt works. If you'll use it often, test it on several real inputs. See [evals](/learn/evals/).
