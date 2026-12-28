---
key: "chunking-and-metadata"
n: 4
module: "knowledge"
label: "Chunking and metadata"
title: "How to chunk documents and add metadata for RAG"
goal: "Cut long documents into small pieces that make sense alone, and label each one so you can filter it, show it and update it."
flow: "Document|Title and sections; Split|At each heading; Label|Who, what, when; Store|Ready to search"
code: ["assistant/rag/chunk.py", "knowledge"]
related: ["rag", "vector-databases", "data-privacy"]
aliases: ["chunk", "splitting", "overlap", "metadata", "filter", "documents"]
sources: [{"title": "Contextual retrieval (Anthropic)", "url": "https://www.anthropic.com/engineering/contextual-retrieval"}]
description: "Cut long documents into small pieces that make sense alone, and label each one so you can filter it, show it and update it."
image: "/assets/social/assistant/chunking-and-metadata.png"
---
## Step 1. Label the document

Metadata is information about the text. Put it at the top of each file.

```markdown
---
title: Refund rules for staff
audience: staff
updated: 2026-11-20
---
# Refund rules for staff

## How much can I refund without approval?
```

From [`knowledge/staff-refunds.md`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/knowledge/staff-refunds.md#L1-L8)

`audience` matters most here. It decides who may ever see this text.

## Step 2. Split at the headings

Writers already group ideas under headings, so start there. Only split a section again when it's long.

```python
for section in re.split(r"^## ", body, flags=re.M)[1:]:
    heading, _, text = section.partition("\n")
    words = text.split()
    for start in range(0, max(len(words) - overlap, 1), max_words - overlap):
        piece = " ".join(words[start : start + max_words])
        # The title and heading go into the text, so the piece makes sense by itself.
        full = f"{meta['title']}: {heading.strip()}\n{piece}"
```

From [`assistant/rag/chunk.py`](https://github.com/halloshrikant/conversational-ai-assistant/blob/main/assistant/rag/chunk.py#L30-L36)

Two details make a big difference:

- **The title and heading go into every piece.** "Within 14 days" means little alone. "Returns: How long do I have?" explains it.
- **Long pieces overlap.** The last 20 words of one piece start the next, so a sentence on the edge keeps its context.

## Step 3. Use each label

<div class="table" markdown="1">

| Label | What it's for |
| --- | --- |
| `title`, `section` | Show the source under the answer |
| `audience` | Search only what this person may see |
| `updated` | Show how fresh the answer is |
| `file` | Find and replace pieces when a document changes |
| `id` | Made from the text, so a changed piece gets a new id |

</div>

## Step 4. Try it

Add a file to `knowledge/` with the same three labels, restart, and ask about it. Pieces are only embedded again when something changed.

## Check yourself

<details markdown="1"><summary>Your pieces are 20 words long. What goes wrong?</summary>

Each piece loses its meaning, so search finds text that matches but doesn't answer. Pieces that are too long have the opposite problem: the answer is buried in other text.

</details>

## Watch out for

Copying a chunk size from a blog post. The best size depends on your documents. Try two or three sizes and compare them with [your evaluation](/assistant/evaluation/).
