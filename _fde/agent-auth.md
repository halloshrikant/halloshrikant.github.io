---
key: "agent-auth"
n: 14
module: "agents"
label: "Sign-in and permissions"
title: "Agent authentication and authorization"
goal: "Authentication checks who is calling. Authorization checks what they may do. Check both on every request, before the agent does any work."
flow: "Token|Who is calling?; Scope|May they do this?; Ownership|Is it their order?; Confirm|Are they sure?"
run: "uv run 7_auth.py"
sources: [{"title": "Enterprise-ready features (A2A docs)", "url": "https://a2a-protocol.org/latest/topics/enterprise-ready/"}, {"title": "MCP authorization", "url": "https://modelcontextprotocol.io/docs/tutorials/security/authorization"}, {"title": "OAuth 2.0 for beginners", "url": "https://www.oauth.com/"}]
related: ["agent-guardrails", "prompt-injection", "data-privacy"]
aliases: ["authentication", "authorization", "oauth", "jwt", "bearer token", "scope", "security", "permissions"]
description: "Authentication checks who is calling. Authorization checks what they may do. Check both on every request, before the agent does any work."
image: "/assets/social/fde/agent-auth.png"
---
## Step 1. Say on the card that you need a token

```python
security_schemes={
    "token": SecurityScheme(http_auth_security_scheme=HTTPAuthSecurityScheme(scheme="bearer", bearer_format="JWT"))
},
security_requirements=[SecurityRequirement(schemes={"token": StringList(list=["refunds:write"])})],
```

The card stays public. It says what is needed, never the token itself.

## Step 2. Check who is calling

Check the token before the request reaches your agent. A good token is signed, hasn't expired and was made for **this** agent.

```python
claims = jwt.decode(
    token, SECRET, algorithms=["HS256"], audience=self.audience, options={"require": ["exp", "sub"]}
)
```

If any check fails, answer with a 401 and stop. The demo signs its own tokens. In real life, use tokens from the customer's identity provider and check them with its public keys.

## Step 3. Check what they may do

```python
if "refunds:write" not in context.call_context.state["auth"].scopes:
    await updates.reject(new_text_message("Your token doesn't allow refunds."))
    return
```

Then check the thing itself. A person may be allowed to ask for refunds, but only for their own orders.

```python
if result.is_error or order["customer"] != user:
    await updates.reject(new_text_message(f"You have no order {order_id}."))
    return
```

`user` comes from the token, never from the message. Anyone can write "I am Asha".

## Step 4. Send the token

The SDK reads the card and adds the token only when the agent asks for one:

```python
return [AuthInterceptor(OneToken(token))]
```

## Step 5. Try to break in

```bash
uv run 7_auth.py
```

```text
Token made for another agent
   refused: HTTP Error 401: Client error '401 Unauthorized' ...

Real user, but read-only
   rejected: Your token doesn't allow refunds.

Someone else's order
   rejected: You have no order 1042.

The right user with the right scope
   input-required: Refund 80 for order 1042? Reply confirm or stop.
```

## Check yourself

<details markdown="1"><summary>Why does "Someone else's order" say "You have no order 1042" and not "That's Asha's order"?</summary>

The second answer would leak who owns the order. Say only what the caller is allowed to know.

</details>

<details markdown="1"><summary>Should agent A pass its own token on to agent B?</summary>

No. Agent B could then act as A anywhere that token works. Get a separate token for B, with only the access that job needs.

</details>

## Watch out for

Asking the model to enforce permissions. A clever message can talk a model round. It can't talk round an `if` statement.
