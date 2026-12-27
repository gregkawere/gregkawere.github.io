// Draws the page from projects.js. To change the words, edit projects.js.
{
  const $ = (id) => document.getElementById(id);

  // el("p", { class: "x" }, "text", child, ...) makes one element.
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) if (value) node.setAttribute(key, value);
    node.append(...children.filter(Boolean));
    return node;
  };

  const slug = (p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  for (const p of PROJECTS) {
    const built = Boolean(p.picture);
    $("board").append(
      el(built ? "a" : "div", { class: built ? "chip" : "chip empty", href: built && "#" + slug(p) },
        el("b", {}, p.short || p.name), el("span", {}, p.kind)));
    if (!built) continue;
    $("list").append(
      el("article", { id: slug(p) },
        el("img", { src: p.picture, alt: p.alt, width: 1200, height: 750, loading: "lazy" }),
        el("p", { class: "kind" }, p.kind),
        el("h3", {}, p.name),
        el("p", {}, p.text),
        el("p", { class: "links" },
          p.open && el("a", { class: "btn", href: p.open }, p.openLabel || "Open"),
          el("a", { class: "btn line", href: p.code }, "See the code"))));
  }

  const linked = (text, link) => link ? el("a", { href: link }, text) : text;
  const row = (title, items, listClass, draw) => items?.length && el("div", { class: "row" },
    el("h3", {}, title),
    el("ul", { class: listClass }, ...items.map((item) => el("li", {}, ...draw(item)))));
  const named = (x) => [el("b", {}, linked(x.name, x.link)), x.text && el("p", {}, x.text)];

  const parts = [
    CV.about && el("p", { class: "lead" }, CV.about),
    row("Work", CV.work, "jobs", (j) => [
      el("p", { class: "when" }, j.when, el("br"), j.place),
      el("div", {},
        el("h4", {}, j.what + ", ", linked(j.where, j.link)),
        ...j.did.map((d) => el("p", {}, d)))]),
    row("Founder of", CV.founded, "two", named),
    row("Education", CV.education, "", (e) => [e]),
    row("Skills", CV.skills, "", named),
    row("Research interests", CV.research, "two", (r) => [r]),
    row("Contact", CV.contact, "inline", named),
  ].filter(Boolean);

  if (parts.length) {
    $("cv").append(el("h2", {}, "CV"), ...parts);
    $("cv").hidden = $("cvlink").hidden = false;
  }
  // The sections are drawn after load, so go to the one in the address now.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
