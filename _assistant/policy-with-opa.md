---
key: "policy-with-opa"
n: 16
module: "safety"
label: "Policy with OPA"
title: "Control AI agents with Open Policy Agent (OPA)"
goal: "Keep the rules about who may do what in one file, outside your code. Ask before every action, and treat no answer as no."
flow: "Action|Read order 1043; Ask OPA|Who, what, whose?; Yes|Continue; No, or no reply|Stop"
code: ["assistant/safety/policy.rego", "assistant/safety/policy.py", "assistant/safety/identity.py"]
related: ["agent-guardrails", "ai-governance", "data-privacy"]
aliases: ["opa", "rego", "authorization", "permissions", "rbac", "access control", "identity", "jwt"]
sources: [{"title": "OPA documentation", "url": "https://www.openpolicyagent.org/docs"}, {"title": "Rego language", "url": "https://www.openpolicyagent.org/docs/policy-language"}]
description: "Keep the rules about who may do what in one file, outside your code. Ask before every action, and treat no answer as no."
image: "/assets/social/assistant/policy-with-opa.png"
---
## Step 1. Write the rules

OPA rules are written in a language called Rego. This says: a customer may read an order if they own it.

```rego
allow if {
	input.action == "read_order"
	input.role == "customer"
	input.owner == input.user
}
```

From [`assistant/safety/policy.rego`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/safety/policy.rego#L19-L23)

Everything starts from no:

```rego
default allow := false
```

From [`assistant/safety/policy.rego`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/safety/policy.rego#L5-L5)

## Step 2. Ask before each action

```python
question = {"action": action, **who, **details}
if not OPA_URL:
    return in_python(question)
try:
    async with httpx.AsyncClient(timeout=2) as http:
        reply = await http.post(f"{OPA_URL}/v1/data/chat", json={"input": question})
        reply.raise_for_status()
        return {**NOTHING, **reply.json().get("result", {})}
except httpx.HTTPError:
    return NOTHING
```

From [`assistant/safety/policy.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/safety/policy.py#L15-L24)

If OPA is down, the answer is no. This is called failing closed.

## Step 3. Give each agent its own token

The app never passes the user's token on. It makes a new one that lasts a minute and works for one agent only.

```python
token = make_token(who["user"], who["role"], audience=self.name, seconds=60)
```

From [`assistant/agents/registry.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/agents/registry.py#L31-L31)

If the store agent's token leaks, it's useless at the orders agent.

## Step 4. Ask it yourself

Start OPA with the project's rules:

```bash
docker run --rm -p 127.0.0.1:8181:8181 -v "$PWD/assistant/safety/policy.rego:/policy.rego:ro" openpolicyagent/opa:1.23.3-static run --server --addr :8181 /policy.rego
```

Then, in a second window, ask if Asha may read Ravi's order:

```bash
curl localhost:8181/v1/data/chat/allow -d '{"input": {"action": "read_order", "role": "customer", "user": "asha", "owner": "ravi"}}'
```

The reply is `{"result":false}`. Change the owner to `asha` and it becomes `true`.

## Step 5. Test the rules

Without OPA, the same rules run in Python, so the project works on any laptop. A test asks both the same questions and fails if they ever disagree.

## Check yourself

<details markdown="1"><summary>Why not put these rules in the agent's instructions?</summary>

A model can be tricked or make a mistake. OPA always gives the same answer to the same question, and you can test it.

</details>

## Watch out for

Telling people too much when the answer is no. We say "I can't find order 1044" both when it doesn't exist and when it belongs to someone else.
