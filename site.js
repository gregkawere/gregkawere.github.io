// Draws the projects and the CV from projects.js. To change them, edit that file.
{
  const $ = (id) => document.getElementById(id);

  // el("p", { class: "x" }, "text", child, ...) makes one element.
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) if (value) node.setAttribute(key, value);
    node.append(...children.filter(Boolean));
    return node;
  };

  for (const p of PROJECTS) {
    const links = Object.entries(p.links);
    $("list").append(
      el("article", {},
        // The picture opens the same page as the first link, so the keyboard skips it.
        el("a", { href: links[0][1], tabindex: "-1", "aria-hidden": "true" },
          el("img", { src: p.picture, alt: p.alt, width: 960, height: 600 })),
        el("h3", {}, p.name),
        el("p", {}, p.text),
        el("p", { class: "links" },
          ...links.map(([label, href]) => el("a", { href, "aria-label": `${label}: ${p.name}` }, label)))));
  }

  const linked = (text, link) => link ? el("a", { href: link }, text) : text;
  const row = (title, items, listClass, draw) => items?.length && el("div", { class: "row" },
    el("h3", {}, title),
    el("ul", { class: listClass }, ...items.map((item) => el("li", {}, ...draw(item)))));
  const named = (x) => [el("b", {}, linked(x.name, x.link)), x.text && el("p", {}, x.text)];

  $("cv").append(...[
    row("Work", CV.work, "jobs", (j) => [
      el("p", { class: "when" }, j.when, el("br"), j.place),
      el("div", {},
        el("h4", {}, j.what + ", ", linked(j.where, j.link)),
        ...j.did.map((d) => el("p", {}, d)))]),
    row("Founder of", CV.founded, "two", named),
    row("Education", CV.education, "", (e) => [e]),
    row("Skills", CV.skills, "", named),
  ].filter(Boolean));

  // The sections are drawn after load, so go to the one in the address now.
  if (location.hash) $(location.hash.slice(1))?.scrollIntoView();
}
