---
key: "discovery"
n: 3
module: "discover"
label: "Find the real problem"
title: "How to find the real problem"
goal: "Watch the work, ask about the last time it happened, and draw the steps. The best place to start is where time, money or patience runs out."
flow: "Listen|To the people doing the work; Watch|A real case, start to finish; Draw|Every step and wait; Choose|The costliest step"
sources: [{"title": "Discovery phase (GOV.UK Service Manual)", "url": "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works"}, {"title": "User interviews (Nielsen Norman Group)", "url": "https://www.nngroup.com/articles/user-interviews/"}]
related: ["workflows-or-agents", "human-in-the-loop"]
aliases: ["discovery", "requirements", "interview", "stakeholder", "customer"]
description: "Watch the work, ask about the last time it happened, and draw the steps. The best place to start is where time, money or patience runs out."
image: "/assets/social/fde/discovery.png"
---
## Step 1. Talk to three kinds of people

- **The person who does the work.** They know what really happens.
- **The person who owns the result.** They know what it costs and what good looks like.
- **The person who runs the systems.** They know what you can connect to and what is off limits.

## Step 2. Ask about the past, not the future

People are poor at guessing what they'd use, but good at describing yesterday. Copy these questions:

```text
1. Tell me about the last time you did this. What happened first?
2. Can you show me, with a real case?
3. Where did you have to wait, copy or check something?
4. What goes wrong most often? What happens then?
5. How many of these do you handle in a week?
6. What have you already tried?
7. Who else is affected by this?
```

## Step 3. Draw what happens today

Write one line for each step. Note who does it, which system they use and how long it takes. For our shop:

{% include flow.html label="A return question today" steps="Customer emails|Waits in a queue; Agent finds the order|Order system; Agent finds the policy|A shared document; Agent replies|Often the next day" tone="warn" %}

Looking things up takes most of the time, and it's the same every time. That's a good sign for automation.

## Step 4. Write the problem in one sentence

```text
[Who] can't [do what] because [reason], which costs [what].

Support staff can't answer return questions quickly because orders and
policies are in separate systems, which means customers wait until the next day.
```

Read it back to the customer. If they say "yes, exactly", move on. If not, keep listening.

## Check yourself

<details markdown="1"><summary>A manager says the process takes five minutes. The staff say thirty. Whose number do you use?</summary>

Neither yet. Watch a few real cases and time them. The gap itself is useful: it often hides the problem you're looking for.

</details>

## Watch out for

Talking about your solution too early. Once you mention it, people talk about that and stop telling you about the problem.
