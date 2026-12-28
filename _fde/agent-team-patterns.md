---
key: "agent-team-patterns"
n: 13
module: "agents"
label: "Team patterns"
title: "Orchestrator, supervisor and peer-to-peer agents"
goal: "Use an orchestrator when you know the steps, a supervisor when someone must judge the work, and peers when each agent knows who to ask."
diagram: "patterns"
flow: "Orchestrator|You fix the plan; Supervisor|A lead checks and decides; Peer to peer|Agents ask each other"
run: "uv run 6_patterns.py"
sources: [{"title": "Building effective agents (Anthropic)", "url": "https://www.anthropic.com/engineering/building-effective-agents"}, {"title": "Multi-agent patterns (LangChain docs)", "url": "https://docs.langchain.com/oss/python/langchain/multi-agent"}]
related: ["orchestration-patterns", "multi-agent-systems", "workflows-or-agents"]
aliases: ["orchestrator", "supervisor", "peer to peer", "swarm", "hierarchy", "design patterns"]
description: "Use an orchestrator when you know the steps, a supervisor when someone must judge the work, and peers when each agent knows who to ask."
image: "/assets/social/fde/agent-team-patterns.png"
---
People use these names in different ways. This course uses them as shown above.

## Step 1. Choose a pattern

<div class="table" markdown="1">

| | Best when | Main risk |
| --- | --- | --- |
| **Orchestrator** | The steps are known in advance | Breaks when a case doesn't fit the plan |
| **Supervisor** | Quality varies and needs checking | Slower and costs more |
| **Peer to peer** | Each agent has a clear specialty | Hard to follow, and can go in circles |

</div>

If you aren't sure, start with an orchestrator. It's the easiest to test and explain.

## Step 2. Orchestrator: fix the plan in code

Split the work, run the parts at the same time and combine the results.

```python
async def orchestrator():
    replies = await asyncio.gather(*(ask(ORDERS, f"Can I return order {n}?") for n in ("1042", "1043")))
    return " ".join(reply.text for reply in replies)
```

## Step 3. Supervisor: check and decide

The lead looks at each reply, then accepts it, asks again or stops. The limit on rounds matters.

```python
async def supervisor(max_rounds=3):
    reply = await ask(ORDERS, "Can I return my shoes?")
    for _ in range(max_rounds):
        if reply.state == "completed":
            return "Accepted by the supervisor."
        if reply.state != "input-required":
            break
        reply = await ask(ORDERS, "1042", continues=reply)
    return "Stopped. Passing this to a person."
```

The example uses fixed rules. In a real system, a model makes the decision inside the loop.

## Step 4. Peer to peer: ask another agent directly

The refunds agent doesn't know the return rules. It asks the agent that does.

```python
check = await ask(f"http://127.0.0.1:{orders_agent.PORT}", f"Can I return order {order_id}?")
```

## Step 5. Run all three

```bash
uv run 6_patterns.py
```

```text
Supervisor
   worker: Which order number?
   supervisor: use 1042, from the customer's history
   worker: Yes. Order 1042 (running shoes) can be returned for 18 more days.
   result: Accepted by the supervisor.
```

## Check yourself

<details markdown="1"><summary>Every order needs the same three checks, in any order. Which pattern?</summary>

Orchestrator. The steps are known and don't depend on each other, so run them at the same time.

</details>

<details markdown="1"><summary>How do you stop two peers from asking each other forever?</summary>

Send a count with each request and refuse when it reaches a limit. Set a time limit as well.

</details>

## Watch out for

Too many agents. If two agents always work together and share the same data, make them one.
