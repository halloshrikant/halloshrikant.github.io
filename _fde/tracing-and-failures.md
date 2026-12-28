---
key: "tracing-and-failures"
n: 15
module: "agents"
label: "Tracing and failures"
title: "Trace every agent, and recover when one fails"
goal: "A trace shows one request across every agent. Time limits, retries and a fallback keep the system useful when part of it breaks."
flow: "Limit the wait|Set a timeout; Try again|With a growing pause; Fall back|A useful message; Look at the trace|Find the cause"
run: "uv run 8_trace_and_recover.py"
sources: [{"title": "Traces (OpenTelemetry docs)", "url": "https://opentelemetry.io/docs/concepts/signals/traces/"}, {"title": "Timeouts, retries and backoff (AWS)", "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"}, {"title": "A2A Python SDK", "url": "https://github.com/a2aproject/a2a-python"}]
related: ["observability", "agent-guardrails", "cost-and-speed"]
aliases: ["opentelemetry", "distributed tracing", "observability", "retry", "timeout", "idempotency", "circuit breaker", "fallback"]
description: "A trace shows one request across every agent. Time limits, retries and a fallback keep the system useful when part of it breaks."
image: "/assets/social/fde/tracing-and-failures.png"
---
With one agent, you can read its log. With three, you need to see how a request moved between them.

## Step 1. Turn on tracing

The A2A SDK has an [OpenTelemetry](https://opentelemetry.io/) plugin. Turn it on before you create any agents.

```python
provider = TracerProvider()
provider.add_span_processor(SimpleSpanProcessor(_memory))
trace.set_tracer_provider(provider)
plugins.set_global(plugins.sequential(OpenTelemetryPlugin()))
```

It adds a trace id to each request, so the next agent joins the same trace. MCP calls are included too.

## Step 2. Read the trace

```bash
uv run 8_trace_and_recover.py
```

```text
front desk [internal] 801 ms
  SendStreamingMessage [client] 798 ms
    SendStreamingMessage [server] 793 ms                 <- refunds agent
      MCP send tools/call get_order [client] 1 ms
      SendStreamingMessage [client] 411 ms
        SendStreamingMessage [server] 409 ms             <- orders agent
          MCP send tools/call get_order [client] 1 ms
          MCP send tools/call get_return_policy [client] 1 ms
```

This is shortened, and your times will differ. Each step sits inside the one that called it, so you can see which agent was slow.

## Step 3. Limit the wait, then try again

```python
for attempt in range(1, tries + 1):
    try:
        return (await asyncio.wait_for(ask(card, text, interceptors=ME), timeout)).text
    except (A2AClientError, TimeoutError) as error:
        if attempt < tries:
            await asyncio.sleep(0.2 * 2**attempt)
return "The orders team is offline. We've saved your question and will reply by email."
```

The pause doubles each time, which gives a struggling system room to recover. The last line is the fallback. Only promise what you really do: if it says the question is saved, save it.

## Step 4. Make repeats safe

A retry can arrive after the first request already worked. The refunds agent keeps one receipt for each order, so a repeat returns the same receipt and never pays twice.

```python
receipt = self.refunded.setdefault(order_id, f"R-{order_id}")
```

In production, keep this in a database with a unique key.

## Step 5. Plan for each kind of failure

<div class="table" markdown="1">

| What happens | What to do |
| --- | --- |
| No connection, or too slow | Try again, then fall back |
| `rejected` | Don't retry. Explain why |
| `input-required` | Ask the person |
| `failed` | Record it, then offer a person |
| One of three agents fails | Give the two answers you have and say what's missing |

</div>

## Check yourself

<details markdown="1"><summary>Is it safe to retry every request three times?</summary>

Only if doing it twice causes no harm. Reading is safe. Paying isn't, unless you check for repeats as in step 4.

</details>

## Watch out for

Private data in traces. Record ids and timings, not names or full messages, unless you've agreed on that with the customer.
