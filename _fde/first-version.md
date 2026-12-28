---
key: "first-version"
n: 7
module: "build"
label: "Build a first version"
title: "How to build a first version people can try"
goal: "An agent is a loop: the model picks a tool, your code runs it, and the result goes back. Build that, show it to a real user, then improve it."
flow: "Think|The model picks the next step; Act|Your code runs a tool; Observe|The result goes back; Answer|When it has enough"
repo: "https://github.com/halloshrikant/ai-agent-from-scratch"
run: "uv run agent.py --demo"
sources: [{"title": "Tool use (Claude docs)", "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"}, {"title": "How AI agents work", "url": "https://halloshrikant.github.io/blog/how-ai-agents-work/"}]
related: ["ai-agents", "tool-calling", "react-and-planning"]
aliases: ["prototype", "mvp", "proof of concept", "agent loop"]
description: "An agent is a loop: the model picks a tool, your code runs it, and the result goes back. Build that, show it to a real user, then improve it."
image: "/assets/social/fde/first-version.png"
---
## Step 1. Run a small agent

This one is about 80 lines of Python. The demo needs no API key.

```bash
git clone https://github.com/halloshrikant/ai-agent-from-scratch
cd ai-agent-from-scratch
uv run agent.py --demo
```

## Step 2. Read the loop

This is the heart of every agent, with the details removed:

```python
for step in range(1, MAX_STEPS + 1):
    reply = ask_model(messages)
    messages.append({"role": "assistant", "content": reply.content})

    if reply.stop_reason == "end_turn":
        return "".join(block.text for block in reply.content if block.type == "text")

    results = []
    for call in reply.content:
        if call.type == "tool_use":
            output, failed = run_tool(call.name, call.input)
            results.append({"type": "tool_result", "tool_use_id": call.id, "content": output, "is_error": failed})

    messages.append({"role": "user", "content": results})
```

`MAX_STEPS` stops it from going round forever.

## Step 3. Add one of the customer's tools

Open `tools.py`. Add a function, then describe it in the `TOOLS` list. Keep the description short and say when to use it.

## Step 4. Show it to one real user

Sit beside someone who does the job. Give them a real case and say nothing. Write down:

```text
What did they type first?
Where did they stop or look confused?
What did they check before trusting the answer?
What did they ask for that isn't there?
```

Fix the biggest problem and show them again, the same week if you can.

## Check yourself

<details markdown="1"><summary>The agent gives a wrong answer in the first demo. What do you do?</summary>

Say so and keep the example. It becomes your first test case in [Test before release](/fde/test-before-release/).

</details>

## Watch out for

Polishing alone. A rough version in front of a user teaches you more than a perfect one that nobody has tried.
