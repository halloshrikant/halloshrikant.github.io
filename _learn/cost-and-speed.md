---
key: "cost-and-speed"
n: 37
group: "quality"
level: "Intermediate"
label: "Cost and speed"
title: "How do you make AI cheaper and faster?"
answer: "Send less text, use a smaller model where it's good enough, and reuse work. Measure quality each time, so you don't save money by getting worse."
flow: "Measure|Where does it go?; Trim|Shorter input and output; Right-size|Smaller model if it passes; Reuse|Cache what repeats"
related: ["context-window", "small-and-open-models", "observability"]
aliases: ["latency", "token cost", "prompt caching", "model routing", "batching", "optimisation"]
sources: [{"title": "Building effective agents, Anthropic", "url": "https://www.anthropic.com/engineering/building-effective-agents"}]
description: "Send less text, use a smaller model where it's good enough, and reuse work. Measure quality each time, so you don't save money by getting worse."
image: "/assets/social/learn/cost-and-speed.png"
---
## In a sensible order

1. **Measure first.** Find the few requests that use the most.
2. **Trim the input.** Remove old history, unused tools and passages that don't help.
3. **Ask for less.** Output usually costs more per token than input, and takes time to write.
4. **Cache.** Many providers charge less when the start of your prompt repeats, so keep the fixed part first.
5. **Use a smaller model** for simple steps, if it passes your tests.
6. **Batch** work that can wait, where your provider offers a discount.
7. **Run steps in parallel** when they don't depend on each other.

## Make it feel faster

Show the answer as it's written, and say what is happening: "Checking your order".

## Watch out for

Count the cost of a **finished job**, not of one call. A cheap model that needs three tries, or sends the customer to a person, isn't cheap.
