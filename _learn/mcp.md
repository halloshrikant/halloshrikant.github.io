---
key: "mcp"
n: 19
group: "agents"
level: "Intermediate"
label: "MCP"
title: "What is MCP?"
answer: "The Model Context Protocol (MCP) is an open standard for connecting AI apps to tools and data. Build a connection once, and any app that supports MCP can use it."
flow: "AI app|Claude, ChatGPT, an editor; MCP|One shared standard; MCP server|Offers tools and data; Your system|Files, tickets, databases"
related: ["tool-calling", "skills-or-something-else", "a2a"]
aliases: ["model context protocol", "MCP server", "connectors", "integrations"]
article: "/blog/mcp-search-and-execute/"
repo: "https://github.com/halloshrikant/mcp-search-execute-demo"
sources: [{"title": "MCP introduction", "url": "https://modelcontextprotocol.io/docs/getting-started/intro"}]
course: "/fde/connect-data/"
description: "The Model Context Protocol (MCP) is an open standard for connecting AI apps to tools and data. Build a connection once, and any app that supports MCP can use it."
image: "/assets/social/learn/mcp.png"
---
Its makers compare it to USB-C. Before a shared plug, every device needed its own cable. Before MCP, every AI app needed its own connection to every system.

## What a server can offer

- **Tools:** actions the model can take, such as "create ticket"
- **Resources:** data the app can read, such as a file
- **Prompts:** ready-made instructions a person can choose

## When it helps

You want the same connection to work in several AI apps, or you want to use one that someone else has built. If one app needs one function, ordinary [tool calling](/learn/tool-calling/) is simpler.

## Watch out for

- **Trust.** A server can see what you send it, and what it returns can try to steer your agent. Install only those you trust.
- **Access.** Give each server the narrowest permissions that work.
- **Too many tools.** A long list fills the context and makes choosing harder. The article below shows one way round this.
