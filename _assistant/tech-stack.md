---
key: "tech-stack"
n: 2
module: "start"
label: "Every tool, part by part"
title: "The conversational AI tech stack: every part and its tools"
goal: "Each part of the assistant has a job, and many tools can do that job. See what we use, what you could use instead, and how to choose."
flow: "Job|What must it do?; Limits|Data, budget, skills; Try|Test one or two; Choose|Keep it easy to swap"
code: ["pyproject.toml", "compose.yaml"]
related: ["vector-databases", "observability", "guardrails"]
aliases: ["tools", "stack", "langfuse", "arize", "opa", "redis", "qdrant", "pinecone", "langgraph", "comparison"]
sources: [{"title": "OpenTelemetry for generative AI", "url": "https://opentelemetry.io/docs/specs/semconv/gen-ai/"}, {"title": "Agent2Agent protocol", "url": "https://a2a-protocol.org/latest/"}]
description: "Each part of the assistant has a job, and many tools can do that job. See what we use, what you could use instead, and how to choose."
image: "/assets/social/assistant/tech-stack.png"
---
## Step 1. See the whole stack

You don't need all of these. Our assistant uses only the first column of tools.

<div class="table"><table><thead><tr><th>Part</th><th>Used here</th><th>Run it yourself</th><th>Hosted for you</th></tr></thead><tbody>{% for p in site.data.stack %}<tr><td><a href="{{ '/assistant/' | append: p.lesson | append: '/' | relative_url }}">{{ p.part }}</a></td><td>{% include tools.html list=p.here %}</td><td>{% include tools.html list=p.self %}</td><td>{% include tools.html list=p.hosted %}</td></tr>{% endfor %}</tbody></table></div>

"Run it yourself" tools have different licences, and some offer a hosted version too. Check the licence before you use one at work.

## Step 2. Choose with five questions

1. **Where may the data go?** If it must stay inside your company, start with tools you can run yourself.
2. **What does your team already run?** If you have Postgres, try pgvector before you add a new database.
3. **How much will it handle?** Test with your own data and your real number of users.
4. **What does it cost to run?** Count the time your team spends looking after it, not only the price.
5. **Can you leave?** Open standards help: A2A between agents, MCP for tools, OpenTelemetry for traces.

## Step 3. Keep every part easy to swap

Our storage has one small interface and two versions. The rest of the code can't tell which one is running.

```python
@cache
def kv():
    return Redis() if REDIS_URL else Memory()
```

From [`assistant/memory/kv.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/memory/kv.py#L57-L59)

## Check yourself

<details markdown="1"><summary>Your company uses Postgres and has 5,000 documents. Do you need a separate vector database?</summary>

Probably not at first. Try pgvector and measure the speed and quality with your own questions. Move only if the results show you need to.

</details>

## Watch out for

Choosing tools from a list like this one. Write down what the part must do first, then test one or two tools with your own questions.
