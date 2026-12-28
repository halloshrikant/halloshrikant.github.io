---
key: "evals"
n: 32
group: "quality"
level: "Beginner"
label: "Evals"
title: "What are AI evals?"
answer: "Evals are tests for AI systems. You run real examples through the system, score the results, and see whether a change made it better or worse."
flow: "Examples|Real questions; Run|Your current system; Score|Against what good means; Compare|Before and after a change"
related: ["llm-as-a-judge", "rag-evaluation", "agent-evaluation"]
aliases: ["evaluation", "eval", "LLM evaluation", "testing AI", "benchmark", "golden dataset"]
sources: [{"title": "Demystifying evals for AI agents, Anthropic", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"}]
course: "/fde/test-before-release/"
description: "Evals are tests for AI systems. You run real examples through the system, score the results, and see whether a change made it better or worse."
image: "/assets/social/learn/evals.png"
---
You change a prompt to fix one answer. Did it break ten others? Without evals, you find out from your users.

## Start small

1. Collect 20 to 50 real examples. Include the ones that went wrong.
2. Write down what a good answer must contain.
3. Run them all and score each one.
4. Change one thing and run them again.

## Three ways to score

| Method | Good for |
|---|---|
| Code | Exact facts, format, totals |
| A model | Tone, completeness, whether the source supports it |
| A person | Setting the standard, and checking the other two |

Use code wherever you can. It's cheap and gives the same result each time.

## Watch out for

- **Public benchmarks** show how a model does in general, not on your task.
- **Easy examples** give a high score and teach you nothing.
- **Randomness.** The same question can get different answers, so run important cases more than once.
