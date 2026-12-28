# halloshrikant.github.io

My site: articles, projects and papers on AI engineering. GitHub Pages builds it from these files, so publishing is just a commit.

## Add an article

1. Copy `_drafts/article-template.md` to `_posts/YYYY-MM-DD-short-name.md`.
2. Write it in Markdown. Remove the `raw` and `endraw` tags around the diagrams.
3. Commit. The article is live in a minute or two at `/blog/short-name/`.

An article dated in the future stays hidden until the site is next built after that date.

## Add a topic guide

1. Copy any file in `_learn/`. The file name becomes the address: `_learn/rag.md` is `/learn/rag/`.
2. Change every field at the top. `key` must match the file name, and `n` sets the order.
3. Commit. Search, the home page and the Previous and Next links update by themselves.

Groups are in `_data/groups.yml` and reading paths are in `_data/paths.yml`.

## Add a course lesson

1. Copy any file in `_fde/` or `_assistant/`. The file name becomes the address: `_fde/deploy.md` is `/fde/deploy/`. The tools for the assistant course are in `_data/stack.yml`.
2. Change every field at the top. `key` must match the file name, `n` sets the order and `module` is one of the keys in `_data/modules/`.
3. Commit. The course page, lesson menu, search and Previous and Next links update by themselves.

The larger diagrams are in `_includes/diagrams/`.

## Draw a flow diagram

```liquid
{% include flow.html label="What it shows" steps="Agent|Plans the task; search()|Finds endpoints; Answer" %}
```

Separate steps with `;` and add a note after `|`. Add `tone="warn"` for the old way or `tone="plain"` for neutral. Three or four steps work best. Diagrams stack on phones.

## Add a project

Edit `_data/projects.yml`.

## Add a paper

1. Put the PDF in `assets/papers/`.
2. Copy `_papers/paper-template.md`, fill it in and remove `published: false`.

The Papers link appears in the menu once there is at least one paper.

## Preview on your computer (optional)

Needs Ruby 3 or later.

```bash
bundle install
bundle exec jekyll serve --drafts
```
