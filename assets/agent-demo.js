// Same orders and rules as github.com/halloshrikant/ai-agent-from-scratch
(() => {
  const ORDERS = {
    1042: { item: "running shoes", category: "shoes", are: "were", arrived: 12 },
    1043: { item: "desk lamp", category: "home", are: "was", arrived: 45 },
    1044: { item: "headphones", category: "electronics", arrives: 2 },
  };
  const RETURN_DAYS = { shoes: 30, home: 30, electronics: 14 };

  function trace(id, hasPolicy) {
    const o = ORDERS[id];
    const steps = [
      ["think", "I don't know anything about this order yet. I should look it up."],
      ["act", `get_order("${id}")`],
      ["observe", o.arrives ? `The ${o.item} are on the way, ${o.arrives} days from delivery.` : `The ${o.item} ${o.are} delivered ${o.arrived} days ago. Category: ${o.category}.`],
    ];
    if (o.arrives) return [...steps, ["think", "That answers the question. I don't need another tool."], ["answer", `Your ${o.item} should arrive in ${o.arrives} days.`]];
    if (!hasPolicy) return [...steps, ["think", "I know when it arrived, but I have no tool for the return rules. I shouldn't guess."], ["answer", `Your ${o.item} arrived ${o.arrived} days ago. I can't see the return policy, so please check with the shop.`]];
    const days = RETURN_DAYS[o.category], left = days - o.arrived;
    return [...steps,
      ["think", "Now I need to know how long returns are allowed for this category."],
      ["act", `get_return_policy("${o.category}")`],
      ["observe", `Returns are allowed for ${days} days after delivery.`],
      ["think", `${days} days allowed, ${o.arrived} days gone. I can answer now.`],
      ["answer", left >= 0 ? `Yes. Your ${o.item} arrived ${o.arrived} days ago, so you have ${left} days left to return them.` : `No. Your ${o.item} arrived ${o.arrived} days ago, and the return period ended ${-left} days ago.`]];
  }

  const NAMES = { think: "Think", act: "Act", observe: "Observe", answer: "Answer" };
  document.querySelectorAll("[data-agent]").forEach((root) => {
    const $ = (s) => root.querySelector(s);
    const log = $(".log"), next = $("[data-next]"), again = $("[data-restart]");
    let steps, at;
    const reset = () => {
      steps = trace($("input[name=order]:checked").value, $("[data-policy]").checked);
      at = 0;
      log.replaceChildren();
      root.querySelectorAll("[data-stage]").forEach((s) => s.classList.remove("on"));
      next.hidden = false;
      again.hidden = true;
    };
    next.addEventListener("click", () => {
      const [stage, text] = steps[at++];
      const row = document.createElement("li"), name = document.createElement("strong");
      const body = document.createElement(stage === "act" ? "code" : "span");
      row.className = stage;
      name.textContent = NAMES[stage];
      body.textContent = text;
      row.append(name, " ", body);
      log.append(row);
      root.querySelectorAll("[data-stage]").forEach((s) => s.classList.toggle("on", s.dataset.stage === stage));
      if (at === steps.length) {
        again.hidden = false;
        again.focus({ preventScroll: true });
        next.hidden = true;
      }
    });
    again.addEventListener("click", () => { reset(); next.focus({ preventScroll: true }); });
    root.addEventListener("change", reset);
    reset();
  });
})();
