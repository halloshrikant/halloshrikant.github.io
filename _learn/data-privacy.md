---
key: "data-privacy"
n: 30
group: "safety"
level: "Beginner"
label: "Data privacy"
title: "How do you protect private data when using AI?"
answer: "Send the model only what the task needs, hide personal details first, and know where the data goes and how long it's kept."
flow: "Need it?|Leave out what you can; Hide it|Name becomes [PERSON_1]; Model|Works without the real name; Restore|Only for allowed users"
related: ["guardrails", "agent-memory", "ai-governance"]
aliases: ["PII", "personal data", "redaction", "masking", "GDPR", "data protection", "confidential"]
sources: [{"title": "OWASP Top 10 for LLM applications", "url": "https://genai.owasp.org/llm-top-10/"}]
description: "Send the model only what the task needs, hide personal details first, and know where the data goes and how long it's kept."
image: "/assets/social/learn/data-privacy.png"
---
## Before you paste

Would you send this text to an outside company? With most online AI tools, that is what happens. Check your employer's policy and the tool's settings first.

## If you're building

1. **Collect less.** A model can sort complaints without knowing who wrote them.
2. **Mask early.** Replace names, account numbers and addresses before the text leaves your system.
3. **Check access at search time.** A shared assistant mustn't reveal a file the user couldn't open themselves.
4. **Clean the logs.** Prompts and answers often end up in monitoring tools, where they are easy to forget.
5. **Read the contract.** Where is data processed, how long is it kept, and is it used for training?

## Watch out for

Automatic masking misses things, especially unusual names and details that identify someone in combination. "The only dentist in our village" contains no name at all.
