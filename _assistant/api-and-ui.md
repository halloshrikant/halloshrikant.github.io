---
key: "api-and-ui"
n: 17
module: "run"
label: "API and chat screen"
title: "Build the API and chat screen for an AI assistant"
goal: "Send each step to the screen as it happens, so people know the assistant is working and can see where the answer came from."
flow: "Ask|One request; Stream|Each step; Answer|With its source; Rate|Was it helpful?"
code: ["assistant/api.py", "assistant/ui/index.html", "assistant/ui/style.css"]
related: ["human-in-the-loop", "cost-and-speed"]
aliases: ["api", "ui", "frontend", "fastapi", "streaming", "sse", "chat interface"]
sources: [{"title": "Server-sent events (MDN)", "url": "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events"}, {"title": "Streaming in FastAPI", "url": "https://fastapi.tiangolo.com/advanced/custom-response/"}]
description: "Send each step to the screen as it happens, so people know the assistant is working and can see where the answer came from."
image: "/assets/social/assistant/api-and-ui.png"
---
## Step 1. Keep the API small

<div class="table" markdown="1">

| Request | What it does |
| --- | --- |
| `POST /api/chat` | Ask a question, and get the steps and the answer |
| `GET /api/conversations/{id}` | Read a chat again |
| `DELETE /api/conversations/{id}` | Delete it |
| `POST /api/rating` | Helpful or not |
| `GET /api/agents` | The agents, and whether they answer |
| `GET /api/dashboard` | The totals, for staff only |

</div>

Open `http://localhost:8000/docs` to try them all. FastAPI builds that page for you.

## Step 2. Stream the steps

The reply stays open. Each step goes out as soon as it finishes, then the answer.

```python
async def stream():
    job = asyncio.create_task(work())
    while True:
        name, data = await events.get()
        yield f"event: {name}\ndata: {json.dumps(data)}\n\n"
        if name != "step":
            break
    await job
```

From [`assistant/api.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/api.py#L86-L93)

## Step 3. Show them on the screen

```js
for (const part of parts) {
  const [, name, data] = part.match(/^event: (\w+)\ndata: (.*)$/s), item = JSON.parse(data);
  if (name === "step" && item.name !== "Chat turn") showStep(item, $("#steps"));
  if (name === "answer") finish(item);
  if (name === "error") say("assistant", item.text);
}
```

From [`assistant/ui/index.html`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/ui/index.html#L63-L68)

The page uses `textContent`, never `innerHTML`. Text from a user or a model can't run as code.

## Step 4. Give people control

- **Show the source** and its date under each answer.
- **Offer a person** when the assistant can't help.
- **Ask for a rating.** It shows you which answers to fix first.

## Step 5. Replace the demo sign-in

The demo lets you choose a user with no password. Before real people use it, connect your company's sign-in and keep the rest.

## Check yourself

<details markdown="1"><summary>We send the finished answer, not word by word. Why?</summary>

The last guardrail checks the whole answer. If words were already on the screen, it would be too late to stop them. You can stream words, but then you must check as you go.

</details>

## Watch out for

Showing the steps to customers in production. They're great for learning and for staff, but customers only need the answer and its source.
