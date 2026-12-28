---
title: "How AI agents work: run one yourself"
description: A plain guide to AI agents. Step through one in your browser, then build your own in Python.
date: 2026-12-28 07:00:00 +0000
tags: [AI agents, Beginner]
repo: https://github.com/halloshrikant/ai-agent-from-scratch
image: /assets/social/how-ai-agents-work.png
featured: true
---
An AI agent is an AI model that can use tools, in a loop, until a job is done. The easiest way to understand that is to watch one work.

## Try it

Press **Next step** and follow what the agent does.

{% include agent-demo.html %}

Now untick the return policy box and run it again. Nothing else has changed, but with one tool fewer it can't finish the job. An agent is only as useful as the tools you give it.

## The four steps

{% include flow.html label="The agent loop" steps="Think|What do I need next?; Act|Use a tool; Observe|Read the result; Answer|Or go back to Think" %}

1. **Think.** The model reads your question and everything found so far, then decides what to do next.
2. **Act.** It asks for a tool, such as "look up order 1042". Your code runs the tool. The model never runs it directly.
3. **Observe.** The result goes back to the model.
4. **Answer.** If it knows enough, it replies. If not, it goes round again.

With a real model, nobody has to write "first check the order, then check the policy". The model chooses the steps itself, and that is what makes it an agent.

## AI agent or chatbot?

| | Chatbot | AI agent |
|---|---|---|
| What it does | Replies to you | Works towards a goal |
| Where facts come from | Mostly what it learned in training | Tools that look things up |
| Steps | One reply at a time | As many as the job needs |
| Example | "Here is how returns usually work" | "You have 18 days left to return your shoes" |

The line is blurry. Many chat apps now use tools, so they are agents too.

## Build your own

The whole agent is one loop. This is a shortened version:

```python
messages = [{"role": "user", "content": goal}]

while True:
    reply = ask_model(messages)              # Think
    messages.append({"role": "assistant", "content": reply.content})

    if reply.stop_reason == "end_turn":      # Answer
        break

    results = run_tools(reply)               # Act
    messages.append({"role": "user", "content": results})   # Observe
```

To run the full version you need [uv](https://docs.astral.sh/uv/getting-started/installation/), a free Python tool. You don't need an API key:

```bash
git clone https://github.com/halloshrikant/ai-agent-from-scratch.git
cd ai-agent-from-scratch
uv run agent.py --demo
```

The demo uses fixed rules in place of a model. The [README](https://github.com/halloshrikant/ai-agent-from-scratch#use-a-real-model) shows how to switch to a real one, which is a paid service.

### Give it a new tool

A tool is a normal function plus a short description. Here is one that finds a shop's opening hours:

```python
def get_opening_hours(city: str) -> dict:
    return {"city": city, "open": "10:00", "close": "20:00"}
```

[Fork the repo](https://github.com/halloshrikant/ai-agent-from-scratch/fork), add the function to `tools.py` and describe it in the `TOOLS` list. The model reads that description to decide when to use the tool, so write it clearly.

## Keep it safe

- **Start with tools that only read.** Looking up an order can't break anything.
- **Ask a person first** before the agent sends, buys or deletes something.
- **Set a limit on steps.** The full version stops after eight, so it can't run forever.
- **Check the results.** A model can still misread a correct fact.

## When you don't need an agent

If the steps are always the same, write a normal program. It will be cheaper, faster and easier to test. Use an agent when the next step depends on what the last one found.
