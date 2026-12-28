---
key: "fine-tuning"
n: 9
group: "basics"
level: "Intermediate"
label: "Fine-tuning"
title: "What is fine-tuning, and do you need it?"
answer: "Fine-tuning trains an existing model a little more on your own examples. It's good for teaching a style or a narrow task, and rarely the best way to add facts."
flow: "Better prompt|Try this first; RAG|If it lacks facts; Fine-tuning|If behaviour is still off"
tone: "plain"
related: ["rag", "prompt-engineering", "small-and-open-models"]
aliases: ["LoRA", "training", "model customisation", "PEFT", "distillation"]
sources: [{"title": "LoRA paper", "url": "https://arxiv.org/abs/2106.09685"}]
description: "Fine-tuning trains an existing model a little more on your own examples. It's good for teaching a style or a narrow task, and rarely the best way to add facts."
image: "/assets/social/learn/fine-tuning.png"
---
## RAG or fine-tuning?

| Your problem | Try |
|---|---|
| "It doesn't know our latest prices" | RAG |
| "It must show where the answer came from" | RAG |
| "It won't keep to our format, even with examples" | Fine-tuning |
| "A small, cheap model needs to do one task well" | Fine-tuning |

Facts change. With RAG you update a document. With fine-tuning you may have to train again.

## What it takes

You need good examples of the input and the ideal output, a way to test the result, and time to repeat the work when the base model changes. Methods such as LoRA train a small add-on instead of the whole model, which makes this cheaper.

## Watch out for

The model copies your examples, including their mistakes. It can also get worse at things you didn't train, so test those too.
