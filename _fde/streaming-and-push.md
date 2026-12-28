---
key: "streaming-and-push"
n: 11
module: "agents"
label: "Streaming and push"
title: "Streaming and push notifications"
goal: "Stream when someone is watching. Use push notifications when the work takes a long time and nobody should have to wait."
run: "uv run 4_stream_and_push.py"
sources: [{"title": "Streaming and asynchronous operations (A2A docs)", "url": "https://a2a-protocol.org/latest/topics/streaming-and-async/"}]
related: ["a2a", "cost-and-speed"]
aliases: ["sse", "server sent events", "webhook", "push notification", "async", "long running", "polling"]
flow: "Send|Start the task; Stream|Watch it live; Push|Or get called back"
hideflow: true
description: "Stream when someone is watching. Use push notifications when the work takes a long time and nobody should have to wait."
image: "/assets/social/fde/streaming-and-push.png"
---
{% include flow.html label="Streaming: stay on the line" steps="Send a message; Connection stays open; Updates arrive live; Finished" %}
{% include flow.html label="Push: get called back" steps="Send a message|And give your address; Hang up; Agent calls you|At each change; Finished" tone="plain" %}

## Step 1. Choose one

<div class="table" markdown="1">

| | Use it when |
| --- | --- |
| **Streaming** | A person is watching, and it takes seconds or minutes |
| **Push** | It takes a long time, or your app can't stay connected |
| **Polling** (ask again later) | You can't receive calls from outside |

</div>

## Step 2. Stream updates

Say that your agent supports it, on its card:

```python
capabilities=AgentCapabilities(streaming=True, push_notifications=True),
```

That's all. `send_message` streams when both sides support it, and you read each event as it arrives.

```python
async for event in client.send_message(SendMessageRequest(message=message)):
```

## Step 3. Ask for a call-back

Give the agent your address and a secret token. `polling=True` means "don't wait for the answer".

```python
config = ClientConfig(
    streaming=False,
    polling=True,  # return at once instead of waiting for the answer
    push_notification_config=TaskPushNotificationConfig(url="http://127.0.0.1:8010/inbox", token=TOKEN),
)
```

## Step 4. Receive the call

Check the token first. Without it, anyone could send you fake updates.

```python
async def webhook(request):
    if not hmac.compare_digest(request.headers.get("X-A2A-Notification-Token", ""), TOKEN):
        return Response(status_code=401)
    update = (await request.json()).get("statusUpdate")
```

## Step 5. Let the agent send them

```python
push_config_store=push_configs,
push_sender=BasePushNotificationSender(httpx.AsyncClient(), push_configs),
```

## Step 6. Run it

```bash
uv run 4_stream_and_push.py
```

```text
Push: send the task, hang up, and get called back
   sent. State now: TASK_STATE_SUBMITTED
   webhook got: TASK_STATE_WORKING
   webhook got: TASK_STATE_WORKING
   webhook got: TASK_STATE_COMPLETED
```

## Check yourself

<details markdown="1"><summary>Your webhook was down when the task finished. How do you find out?</summary>

Ask the agent with `get_task` and the task id. Treat a push as a hint that something changed, and the task as the truth.

</details>

## Watch out for

Letting callers choose any address. Someone could point your agent at a private system. In production, turn on the SDK's check with `push_url_validator=validate_push_notification_url`.
