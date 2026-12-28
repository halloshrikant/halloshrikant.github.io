(() => {
  const all = (s, r = document) => [...r.querySelectorAll(s)];

  // Search
  all("[data-search]").forEach((form) => {
    const input = form.querySelector("input"), list = form.querySelector(".results"), none = form.querySelector(".none");
    let index;
    const load = () => (index ??= fetch(form.dataset.search).then((r) => r.json()).catch(() => { index = undefined; return null; }));
    const score = (item, words) => {
      const t = item.t.toLowerCase(), a = `${item.a} ${item.q}`.toLowerCase(), d = item.d.toLowerCase();
      let total = 0;
      for (const w of words) {
        const s = t === words.join(" ") ? 20 : t.startsWith(w) ? 10 : t.includes(w) ? 8 : a.includes(w) ? 5 : d.includes(w) ? 1 : 0;
        if (!s) return 0;
        total += s;
      }
      return total;
    };
    const run = async () => {
      const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const items = words.length ? await load() : [];
      if (input.value.toLowerCase().trim().split(/\s+/).filter(Boolean).join(" ") !== words.join(" ")) return;
      const hits = (items || []).map((i) => [score(i, words), i]).filter(([s]) => s).sort((x, y) => y[0] - x[0]).slice(0, 7);
      list.replaceChildren(...hits.map(([, i]) => {
        const li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("strong"), s = document.createElement("span");
        a.href = i.u; b.textContent = i.t; s.textContent = i.d;
        a.append(b, s); li.append(a);
        return li;
      }));
      list.hidden = !hits.length;
      none.textContent = !words.length || hits.length ? "" : items ? "No match yet. Try a shorter word." : "Search isn't available right now. Browse the topics below.";
    };
    input.addEventListener("focus", load, { once: true });
    input.addEventListener("input", run);
    input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; run(); } });
    form.addEventListener("submit", async (e) => { e.preventDefault(); await run(); list.querySelector("a")?.click(); });
  });

  // Reading progress, kept only in this browser
  const KEY = "topics-read";
  const read = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { return new Set(); } };
  const scope = (k) => k.includes(":") ? `${k.split(":")[0]}:` : "";
  const show = () => {
    const done = read();
    all("[data-topic]").forEach((li) => {
      const on = done.has(li.dataset.topic);
      li.classList.toggle("read", on);
      const mark = li.querySelector(".tick");
      if (on && !mark) { const t = document.createElement("span"); t.className = "tick"; t.textContent = scope(li.dataset.topic) ? "Done" : "Read"; li.querySelector("a").after(t); }
      if (!on) mark?.remove();
    });
    all("[data-progress]").forEach((p) => {
      const course = p.dataset.scope || "", mine = [...done].filter((k) => scope(k) === course).length;
      p.hidden = !mine;
      p.textContent = `You've ${course ? "finished" : "read"} ${Math.min(mine, p.dataset.progress)} of ${p.dataset.progress} ${course ? "lessons" : "topics"}. `;
      const next = all("[data-topic]:not(.read)").find((li) => scope(li.dataset.topic) === course)?.querySelector("a");
      if (next) { const a = next.cloneNode(true); a.textContent = `Next: ${next.textContent}`; p.append(a); }
    });
  };
  const guide = document.querySelector("[data-guide]"), button = document.querySelector("[data-done]");
  if (guide && button) {
    const draw = () => { const on = read().has(guide.dataset.guide); button.setAttribute("aria-pressed", on); const lesson = "lesson" in guide.dataset; button.textContent = on ? (lesson ? "Done. Undo?" : "Read. Undo?") : lesson ? "Mark as done" : "Mark as read"; };
    button.hidden = false;
    button.addEventListener("click", () => {
      const done = read();
      done.has(guide.dataset.guide) ? done.delete(guide.dataset.guide) : done.add(guide.dataset.guide);
      try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {}
      draw();
      show();
    });
    draw();
  }
  show();
  addEventListener("pageshow", (e) => { if (e.persisted) show(); });

  // Copy buttons on lesson code
  all("[data-lesson] div.highlighter-rouge").forEach((box) => {
    if (box.classList.contains("language-text") && !box.textContent.includes("[") && !box.textContent.includes("?")) return; // output, not something to reuse
    const b = document.createElement("button");
    b.type = "button"; b.className = "copy"; b.textContent = "Copy";
    b.addEventListener("click", async () => {
      const code = box.querySelector("code");
      try { await navigator.clipboard.writeText(code.textContent); b.textContent = "Copied"; }
      catch { getSelection().selectAllChildren(code); b.textContent = "Selected. Press copy"; }
      setTimeout(() => (b.textContent = "Copy"), 2000);
    });
    box.append(b);
  });

  // Skill builder
  const PRESETS = {
    notes: { name: "meeting-notes", what: "Turns meeting notes into a short summary with decisions and actions", when: "the user shares meeting notes or a transcript", steps: "Write a three-sentence summary\nList each decision\nList each action with an owner and a date\nIf an owner or date is missing, write \"not agreed\"" },
    review: { name: "code-review", what: "Reviews a code change for bugs, missing tests and unclear names", when: "the user asks for a review or shares a diff", steps: "Read the whole change before you comment\nLook for bugs and security problems first\nCheck that new behaviour has a test\nFor each problem, give the file, the reason and a suggested fix\nIf you find nothing important, say so" },
    report: { name: "weekly-report", what: "Writes a one-page weekly status report", when: "the user asks for a weekly update or status report", steps: "Ask for this week's updates if you don't have them\nStart with the one thing readers must know\nList what was finished, what is next and what is blocked\nKeep it under 200 words\nNever invent a number" },
    blank: { name: "", what: "", when: "", steps: "" },
  };
  all("[data-builder]").forEach((root) => {
    const form = root.querySelector("form"), out = root.querySelector("[data-out]"), hint = root.querySelector("[data-hint]"), copy = root.querySelector("[data-copy]");
    const f = form.elements;
    const line = (s) => s.replace(/\s+/g, " ").trim().replace(/[.…]+$/, "");
    const draw = () => {
      const name = f.name.value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").slice(0, 64).replace(/^-+|-+$/g, "") || "my-skill";
      const what = line(f.what.value), when = line(f.when.value);
      const steps = f.steps.value.split("\n").map((s) => s.trim().replace(/^(\d+[.)]|[-*])\s+/, "")).filter(Boolean);
      const description = [what && `${what}.`, when && `Use when ${when}.`].filter(Boolean).join(" ") || "What this skill does. Use when it is needed.";
      const title = name.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
      out.textContent = `---\nname: ${JSON.stringify(name)}\ndescription: ${JSON.stringify(description)}\n---\n\n# ${title}\n\n${(steps.length ? steps : ["Describe the first step"]).map((s, i) => `${i + 1}. ${s}`).join("\n")}\n`;
      root.querySelector("[data-path]").textContent = `${name}/SKILL.md`;
      hint.textContent = !what ? "Say what the skill does." : !when ? "Say when to use it, so the agent knows when to open it." : !steps.length ? "Add at least one step." : "Ready to use.";
    };
    const fill = (key) => {
      for (const [k, v] of Object.entries(PRESETS[key])) f[k].value = v;
      all("[data-preset]", root).forEach((b) => b.setAttribute("aria-pressed", b.dataset.preset === key));
      draw();
    };
    form.addEventListener("submit", (e) => e.preventDefault());
    form.addEventListener("input", draw);
    all("[data-preset]", root).forEach((b) => b.addEventListener("click", () => { fill(b.dataset.preset); if (b.dataset.preset === "blank") f.name.focus(); }));
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(out.textContent); copy.textContent = "Copied"; }
      catch { getSelection().selectAllChildren(out); copy.textContent = "Selected. Press copy"; }
      setTimeout(() => (copy.textContent = "Copy"), 2000);
    });
    root.querySelector("[data-download]").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([out.textContent], { type: "text/markdown" }));
      a.download = "SKILL.md";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    fill("notes");
  });
})();
