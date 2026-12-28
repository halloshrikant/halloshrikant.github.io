---
key: "skills-and-setup"
n: 2
module: "role"
label: "Skills and setup"
title: "Set up your computer and check your skills"
goal: "You need solid coding, a working knowledge of AI agents, and the habit of asking good questions. This lesson gets your tools ready."
flow: "Install uv|It brings Python too; Get the code|One command; Run lesson 1|No API key"
run: "uv run 1_two_protocols.py"
sources: [{"title": "Install uv", "url": "https://docs.astral.sh/uv/getting-started/installation/"}, {"title": "Install Git", "url": "https://git-scm.com/downloads"}]
related: ["large-language-models", "ai-agents", "tool-calling"]
aliases: ["install", "setup", "prerequisites", "skills needed"]
description: "You need solid coding, a working knowledge of AI agents, and the habit of asking good questions. This lesson gets your tools ready."
image: "/assets/social/fde/skills-and-setup.png"
---
## Step 1. Install two tools

Install [Git](https://git-scm.com/downloads) and [uv](https://docs.astral.sh/uv/getting-started/installation/). uv runs Python projects and installs Python if you don't have it.

Check that both work:

```bash
git --version
uv --version
```

## Step 2. Get the course code

```bash
git clone https://github.com/halloshrikant/multi-agent-a2a-mcp
cd multi-agent-a2a-mcp
```

## Step 3. Run something

```bash
uv run 1_two_protocols.py
```

The first run downloads what it needs. Then you should see this:

```text
A2A: ask an agent. It decides how to do the job.
   reply: Yes. Order 1042 (running shoes) can be returned for 18 more days.
```

If you see that line, you're ready. The agents follow fixed rules, so everyone gets the same result.

## Step 4. Check your skills

<div class="table" markdown="1">

| You should be able to | If not, start here |
| --- | --- |
| Read a Python function | The [official tutorial](https://docs.python.org/3/tutorial/) |
| Say what a model can and can't do | [Large language models](/learn/large-language-models/) |
| Explain how an agent uses a tool | [Tool calling](/learn/tool-calling/) |
| Explain a technical idea without jargon | Practise on a friend outside tech |

</div>

## Check yourself

<details markdown="1"><summary>Lesson 1 says a server stopped early. What is the likely cause?</summary>

Another program is using the same port, often an earlier run that is still open. Close it and try again.

</details>

## Watch out for

Waiting until you know everything. Start building now and look up what you need.
