// Draws the page from projects.js. To change the words, edit that file.
{
  const $ = (id) => document.getElementById(id);

  // el("p", { class: "x" }, "text", child, ...) makes one element.
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) if (value !== undefined) node.setAttribute(key, value);
    node.append(...children.filter(Boolean));
    return node;
  };

  const linked = (text, link) => link ? el("a", { href: link }, text) : text;

  // A logo, or the first letters of the name when there is none.
  const logo = (x) => {
    if (x.icon) return el("img", { class: "logo", src: x.icon, alt: "", width: 48, height: 48 });
    const name = x.at || x.name;
    const letters = x.mark || name.split(" ").map((word) => word[0].toUpperCase()).join("").slice(0, 2);
    return el("span", { class: "logo", "aria-hidden": "true", "data-long": letters.length > 3 ? "" : undefined }, letters);
  };

  for (const job of EXPERIENCE)
    $("experience").append(el("li", {}, logo(job),
      el("div", {},
        el("h3", {}, job.name),
        el("p", { class: "at" }, linked(job.at, job.link)),
        el("p", {}, job.text)),
      el("p", { class: "when" }, el("span", {}, job.when), " ", el("span", {}, job.place))));

  const cards = (id, items) => {
    for (const x of items)
      $(id).append(el("li", {}, logo(x),
        el("div", {},
          el("h3", {}, linked(x.name, x.link)),
          el("p", {}, x.text),
          x.code && el("p", {}, el("a", { class: "code", href: x.code, "aria-label": "Code of " + x.name }, "Code")))));
  };
  cards("startups", STARTUPS);
  cards("projects", PROJECTS);

  for (const s of SKILLS)
    $("skills").append(el("li", {}, el("h3", {}, s.name),
      el("ul", { class: "tags" }, ...s.list.map((t) => el("li", {}, t)))));

  for (const e of EDUCATION)
    $("education").append(el("li", {}, el("h3", {}, e.name), e.text && el("p", {}, e.text)));

  $("print").addEventListener("click", () => window.print());
}
