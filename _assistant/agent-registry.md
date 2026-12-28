---
key: "agent-registry"
n: 12
module: "agents"
label: "Agent registry and cards"
title: "Agent registry and agent cards explained"
goal: "An agent card says what an agent can do. A registry is your list of agents you trust. Together, they let you add an agent without changing the flow."
flow: "List|Agents you trust; Read|Each agent's card; Match|Skill to intent; Check|Is it answering?"
code: ["assistant/agents/registry.yaml", "assistant/agents/registry.py"]
related: ["a2a", "multi-agent-systems", "ai-governance"]
aliases: ["agent card", "registry", "discovery", "a2a", "catalogue", "catalog"]
sources: [{"title": "Agent discovery (A2A)", "url": "https://a2a-protocol.org/latest/topics/agent-discovery/"}, {"title": "Agent card specification", "url": "https://a2a-protocol.org/latest/specification/"}]
description: "An agent card says what an agent can do. A registry is your list of agents you trust. Together, they let you add an agent without changing the flow."
image: "/assets/social/assistant/agent-registry.png"
---
## Step 1. Read an agent card

Every A2A agent publishes its card at a fixed address. Start the assistant and look at the agents it found:

```bash
curl http://localhost:8000/api/agents
```

A card holds the name, what the agent does, its skills, and the address to call.

## Step 2. Keep a list of agents you trust

```yaml
agents:
  - {name: knowledge, url: local}
  - {name: orders, url: local}
  - {name: store, url: local}
```

From [`assistant/agents/registry.yaml`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/registry.yaml#L4-L7)

Only these agents are ever called. A card is just a claim, and anyone can publish one, so the decision to trust an agent stays with you.

## Step 3. Match the skill to the intent

The intent classifier says `order`. The registry finds the agent with a skill called `order`. No `if` statements are needed.

```python
async def find(self, skill: str) -> Agent | None:
    await self.refresh()
    return next((a for a in self.found.values() if any(s.id == skill for s in a.card.skills)), None)
```

From [`assistant/agents/registry.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/registry.py#L72-L74)

## Step 4. Add an agent built by someone else

Give its address instead of `local`. It can use LangGraph, ADK or anything else that speaks A2A:

```yaml
  - {name: delivery, url: "https://agents.example.com/delivery"}
```

Then add the intent, and allow it in [the policy](/assistant/policy-with-opa/). It must also accept the sign-in token we send.

## Step 5. Notice when one is missing

If a card can't be read, the agent is marked as missing and tried again 30 seconds later. The dashboard shows it.

## Check yourself

<details markdown="1"><summary>Two agents both have the skill "order". What happens?</summary>

Ours uses the first one in the list. That's a choice you should make on purpose: give each skill one owner, or add a rule for choosing.

</details>

## Watch out for

Letting agents find and trust each other freely. Decide who may join, who owns each agent, and how to remove one quickly.
