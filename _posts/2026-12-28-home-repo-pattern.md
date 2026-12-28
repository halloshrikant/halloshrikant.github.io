---
title: "The home repo pattern: give your coding agent the whole system"
description: How one small repo, plus generated architecture docs, helps an AI coding agent work across many repositories.
date: 2026-12-28 06:00:00 +0000
tags: [AI agents, Software architecture]
repo: https://github.com/halloshrikant/home-repo-template
image: /assets/social/home-repo-pattern.png
---
Many products live in more than one repository: a web shop, a payments service, a login service, a mobile app. A coding agent usually starts inside just one of them.

## The problem

Ask an agent in the storefront repo to add gift cards. It can read the checkout page, but it doesn't know that the payments repo decides which payment methods are allowed.

{% include flow.html tone="warn" label="Start in one repo" steps="AI agent|Opens storefront; Sees part of the system|Payments is out of view; Guesses|Plans half of the change" %}

There's a second problem. Each repo collects its own copy of the same instructions and skills. Someone updates one copy, and the others fall behind.

## The idea

Create one small repo where every agent session starts. It holds no product code. It holds what is shared:

| In the home repo | In each product repo |
|---|---|
| `AGENTS.md`, with a pointer to every repo | The code |
| Skills used across repos | Its own `AGENTS.md`, with build and test commands |
| Shared standards and a glossary | Docs about that repo only |

Matt Pocock describes this as the [home repo pattern](https://aihero.dev/the-home-repo-pattern).

{% include flow.html label="Start in a home repo" steps="AI agent|Starts in the home repo; AGENTS.md|Lists every repo; The right repos|Opened when needed; One plan|Covers the whole change" %}

Your code stays where it is. Each repo keeps its history, its permissions and its issue tracker.

## What a pointer looks like

A pointer is one line in `AGENTS.md`. It says what the repo is, where it lives and where to get it:

```markdown
## Other repos

- **payments** (Payments API): `~/repos/payments`. Clone from `git@github.com:acme/payments.git` if missing.
- **storefront** (Web shop): `~/repos/storefront`. Clone from `git@github.com:acme/storefront.git` if missing.
```

Claude Code reads `CLAUDE.md`, so add that file with a single line, `@AGENTS.md`, to load the same content.

## Add architecture docs

Pointers tell the agent *where* each repo is. They don't say *what* each repo does or how the repos connect.

You can write that by hand. [RepoSwarm](https://github.com/reposwarm/reposwarm), an open-source tool, can also generate it. It analyzes each repo with an AI model and writes a standard `.arch.md` file into a shared folder or repo.

{% include flow.html tone="plain" label="Keep the docs up to date" steps="Your repos|The source of truth; RepoSwarm|Writes .arch.md files; You|Review the result; Home repo|Links to each file" %}

These are two separate projects. Using them together is my suggestion, because they answer different questions:

- The home repo says where things are and how you work.
- The architecture docs say what each repo does.

## Try it

The [template repo](https://github.com/halloshrikant/home-repo-template) has a demo with two tiny sample repos. You need Python 3.9 or later and git.

```bash
git clone https://github.com/halloshrikant/home-repo-template.git
cd home-repo-template
python3 home.py demo
```

Start your coding agent in that folder and ask:

> Plan gift cards across storefront and payments.

When I tested this with Claude Code, it read the pointers, the sample architecture files and the code in both repos. Its plan changed payments first and storefront second, so nothing would break in between. It also asked useful questions, such as whether a gift card can pay for part of an order.

## Use it with your own repos

On GitHub, choose **Use this template** and make your copy private if your repo names are. Then add your repos:

```bash
python3 home.py add payments git@github.com:acme/payments.git --about "Payments API"
python3 home.py sync
```

`sync` clones any missing repos and updates the list in `AGENTS.md`. It doesn't change repos you already have.

To add generated docs, run `python3 home.py arch`. It prints the RepoSwarm commands for your repos, so you can read them before running anything. The demo uses short handwritten files instead, and I haven't yet tested RepoSwarm on a large set of repos.

## Before you start

- **Start small.** Add the few repos you change together most often.
- **Check the privacy rules.** RepoSwarm sends code to an AI model. Make sure your company allows that.
- **Review generated docs.** AI can misread a codebase, and a wrong document can mislead every later session.
- **Keep the shared part small.** If a rule applies to only one repo, leave it in that repo.

## When not to use it

- **You have one repo.** A good `AGENTS.md` in that repo is enough.
- **You already have a monorepo.** The agent can see everything already.
- **You have hundreds of repos.** A flat list gets too long. Group the pointers by business area instead.

## Summary

An agent can only plan with what it can see. A home repo gives it a map, and architecture docs explain the places on that map. You can try the idea with two repos in a few minutes, without moving any code.
