---
key: "observability"
n: 36
group: "quality"
level: "Intermediate"
label: "Observability"
title: "What is AI observability?"
answer: "Observability means recording what your AI system did at each step, so you can find out why it gave a bad answer."
flow: "Request|Gets an ID; Trace|Every model and tool call; Dashboard|Quality, speed and cost; Improve|Failures become tests"
related: ["agent-evaluation", "evals", "cost-and-speed"]
aliases: ["tracing", "monitoring", "LLMOps", "OpenTelemetry", "Arize", "logging", "drift"]
sources: [{"title": "OpenTelemetry for generative AI", "url": "https://opentelemetry.io/docs/specs/semconv/gen-ai/"}]
course: "/fde/tracing-and-failures/"
description: "Observability means recording what your AI system did at each step, so you can find out why it gave a bad answer."
image: "/assets/social/learn/observability.png"
---
Ordinary monitoring says the request succeeded in two seconds. It doesn't say the answer was wrong. For that, you need to see inside.

## What a trace shows

```text
"Can I return order 1042?"          3.1 s
  model   decides to look up order  0.9 s
  tool    get_order("1042")         0.2 s
  model   decides to check policy   0.8 s
  tool    get_return_policy(shoes)  0.1 s
  model   writes the answer         1.1 s
```

If the answer is wrong, you can see whether the order, the policy or the model was to blame.

## What to watch

Failed tool calls, slow steps, cost per finished job, thumbs down, and how often people give up and ask for a person.

## Close the loop

Turn each real failure into an [eval](/learn/evals/), so the same mistake is caught next time.

## Watch out for

Traces contain what people typed. Mask personal data, limit who can read them, and delete them on a schedule.
