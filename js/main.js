/* Renders content/en.js into index.html, plus theme toggle, email and scroll reveal.
   No copy lives here: every visible string comes from window.SITE_CONTENT. */
(function () {
  "use strict";

  var C = window.SITE_CONTENT;
  if (!C) return;

  var PLACEHOLDER = "assets/img/placeholder.svg";
  var doc = document;
  var root = doc.documentElement;

  /* ---------- helpers ---------- */

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  }

  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null && text !== "") n.textContent = text;
    return n;
  }

  /* **bold** → <strong>, *word* → accent span. Builds nodes, never innerHTML. */
  function rich(target, text) {
    var re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
    var last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) target.appendChild(doc.createTextNode(text.slice(last, m.index)));
      var tok = m[0];
      if (tok.slice(0, 2) === "**") target.appendChild(el("strong", null, tok.slice(2, -2)));
      else target.appendChild(el("span", "accent-word", tok.slice(1, -1)));
      last = m.index + tok.length;
    }
    if (last < text.length) target.appendChild(doc.createTextNode(text.slice(last)));
    return target;
  }

  function pill(link, variant, external) {
    var a = el("a", "pill pill--" + variant, link.label);
    a.href = link.href;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  function tagList(tags, extra) {
    var ul = el("ul", "tags" + (extra ? " " + extra : ""));
    tags.forEach(function (t) { ul.appendChild(el("li", "tag", t)); });
    return ul;
  }

  /* ---------- static slots ---------- */

  doc.title = C.meta.title;
  root.lang = C.meta.lang;
  var desc = doc.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", C.meta.description);

  doc.querySelectorAll("[data-text]").forEach(function (n) { n.textContent = get(n.dataset.text) || ""; });
  doc.querySelectorAll("[data-rich]").forEach(function (n) { rich(n, get(n.dataset.rich) || ""); });
  doc.querySelectorAll("[data-aria]").forEach(function (n) { n.setAttribute("aria-label", get(n.dataset.aria) || ""); });
  doc.querySelectorAll("[data-alt]").forEach(function (n) { n.alt = get(n.dataset.alt) || ""; });

  /* ---------- nav ---------- */

  var navList = doc.getElementById("nav-list");
  C.nav.forEach(function (item) {
    var li = el("li");
    var a = el("a", null, item.label);
    a.href = item.href;
    li.appendChild(a);
    navList.appendChild(li);
  });

  /* ---------- email (assembled on first interaction) ---------- */

  function emailLink(variant) {
    var e = C.email || {};
    if (!e.user || !e.domain) return null;
    var a = el("a", "pill pill--" + variant, C.links.email.label);
    a.href = "#contact";
    var armed = false;
    function arm() {
      if (armed) return;
      armed = true;
      try { a.href = "mailto:" + atob(e.user) + "@" + atob(e.domain); } catch (err) { armed = false; }
    }
    ["focus", "pointerenter", "touchstart", "click"].forEach(function (ev) {
      a.addEventListener(ev, arm, { passive: true });
    });
    return a;
  }

  function actionRow(container, withEmail) {
    container.appendChild(pill(C.links.cv, "cta", false)).setAttribute("download", "");
    container.appendChild(pill(C.links.linkedin, "dark", true));
    container.appendChild(pill(C.links.github, "outline", true));
    if (withEmail) {
      var m = emailLink("link");
      if (m) container.appendChild(m);
    }
  }

  actionRow(doc.getElementById("hero-actions"), true);
  actionRow(doc.getElementById("contact-actions"), true);

  /* ---------- highlights ---------- */

  var hl = doc.getElementById("highlight-list");
  C.highlights.items.forEach(function (h) {
    var li = el("li", "highlight reveal");
    li.appendChild(el("span", "highlight-big", h.big));
    li.appendChild(el("span", "highlight-small", h.small));
    hl.appendChild(li);
  });

  /* ---------- projects ---------- */

  function storyList(p) {
    var dl = el("dl", "story");
    [["problem", "problem"], ["whatIDid", "did"], ["result", "result"]].forEach(function (pair) {
      if (!p[pair[1]]) return;
      dl.appendChild(el("dt", null, C.ui[pair[0]]));
      dl.appendChild(rich(el("dd"), p[pair[1]]));
    });
    return dl;
  }

  function projectLink(p) {
    if (!p.link) return null;
    var a = el("a", "text-link", p.link.label);
    a.href = p.link.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.appendChild(el("span", "arrow", "→")).setAttribute("aria-hidden", "true");
    return a;
  }

  var featured = doc.getElementById("featured-list");
  C.featured.projects.forEach(function (p, i) {
    var card = el("article", "feature-card reveal" + (i % 2 ? " feature-card--flip" : ""));
    card.id = p.slug;

    var media = el("div", "feature-media" + (p.image ? "" : " feature-media--empty"));
    var img = el("img");
    img.src = p.image || PLACEHOLDER;
    img.alt = p.image ? p.imageAlt : "";
    img.loading = "lazy";
    img.decoding = "async";
    media.appendChild(img);
    if (!p.image) media.appendChild(el("span", "media-note", C.ui.imagePending));
    if (p.stat) {
      media.classList.add("feature-media--sticker");
      var sticker = el("div", "sticker");
      sticker.appendChild(el("span", "sticker-big", p.stat.big));
      sticker.appendChild(el("span", "sticker-small", p.stat.small));
      media.appendChild(sticker);
    }

    var body = el("div", "feature-body");
    body.appendChild(el("p", "card-label", p.label));
    body.appendChild(el("h3", "feature-title", p.title));
    body.appendChild(el("p", "feature-hook", p.hook));
    body.appendChild(storyList(p));
    body.appendChild(tagList(p.tags));
    var l = projectLink(p);
    if (l) body.appendChild(l);

    card.appendChild(media);
    card.appendChild(body);
    featured.appendChild(card);
  });

  var grid = doc.getElementById("more-grid");
  C.more.projects.forEach(function (p) {
    var card = el("article", "project-card reveal");
    card.id = p.slug;
    card.appendChild(el("p", "card-label", p.label));
    card.appendChild(el("h3", "project-title", p.title));
    card.appendChild(el("p", "project-hook", p.hook));
    card.appendChild(rich(el("p", "project-result"), p.result));

    var details = el("details", "project-details");
    details.appendChild(el("summary", null, C.ui.readMore));
    details.appendChild(storyList({ problem: p.problem, did: p.did }));
    card.appendChild(details);

    card.appendChild(tagList(p.tags, "tags--small"));
    var l = projectLink(p);
    if (l) card.appendChild(l);
    grid.appendChild(card);
  });

  /* ---------- experience ---------- */

  var tl = doc.getElementById("timeline");
  C.experience.groups.forEach(function (g) {
    var group = el("div", "timeline-group");
    group.appendChild(el("h3", "timeline-label", g.label));
    var ol = el("ol", "timeline");
    g.items.forEach(function (it) {
      var li = el("li", "timeline-item reveal");
      var head = el("div", "timeline-head");
      var role = el("p", "timeline-role", it.role);
      head.appendChild(role);
      head.appendChild(el("p", "timeline-dates", it.dates));
      li.appendChild(head);
      li.appendChild(el("p", "timeline-org", it.org + (it.note ? " · " + it.note : "")));
      if (it.desc) li.appendChild(el("p", "timeline-desc", it.desc));
      if (it.tags && it.tags.length) li.appendChild(tagList(it.tags, "tags--small"));
      ol.appendChild(li);
    });
    group.appendChild(ol);
    tl.appendChild(group);
  });

  /* ---------- skills ---------- */

  var sg = doc.getElementById("skill-grid");
  C.skills.groups.forEach(function (g) {
    var card = el("div", "skill-card reveal");
    card.appendChild(el("h3", "skill-label", g.label));
    card.appendChild(tagList(g.items, "tags--plain"));
    sg.appendChild(card);
  });

  /* "Used in projects": tools shown with the project they were used in, not as skills */
  var used = C.skills.usedIn;
  if (used && used.entries.length) {
    var uc = el("div", "skill-card skill-card--used reveal");
    uc.appendChild(el("h3", "skill-label", used.label));
    var ul = el("ul", "used-list");
    used.entries.forEach(function (e) {
      var li = el("li", "used-row");
      li.appendChild(tagList(e.items, "tags--plain"));
      var a = el("a", "text-link used-link");
      a.appendChild(el("span", "arrow", "→")).setAttribute("aria-hidden", "true");
      a.appendChild(doc.createTextNode(e.project));
      a.href = e.href;
      li.appendChild(a);
      ul.appendChild(li);
    });
    uc.appendChild(ul);
    sg.appendChild(uc);
  }

  /* ---------- active section in the nav (scrollspy) ---------- */

  var navLinks = {};
  navList.querySelectorAll("a").forEach(function (a) { navLinks[a.getAttribute("href").slice(1)] = a; });
  /* Sections in page order; data-nav lets a section count as another nav item (More projects → Projects). */
  var spySections = Array.prototype.slice.call(doc.querySelectorAll("main > section, body > footer"))
    .map(function (s) { return { el: s, key: s.dataset.nav || s.id }; })
    .filter(function (s) { return s.key; });
  var activeKey = null;

  function updateActive() {
    var line = window.innerHeight * 0.35;
    var key = null;
    spySections.forEach(function (s) { if (s.el.getBoundingClientRect().top <= line) key = s.key; });
    if (window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 2) key = "contact";
    if (key === activeKey) return;
    activeKey = key;
    Object.keys(navLinks).forEach(function (k) {
      if (k === key) navLinks[k].setAttribute("aria-current", "true");
      else navLinks[k].removeAttribute("aria-current");
    });
  }

  var spyQueued = false;
  window.addEventListener("scroll", function () {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(function () { spyQueued = false; updateActive(); });
  }, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();

  /* ---------- hello in the browser console, for engineers who look ---------- */

  if (C.console && window.console && console.log) {
    var cs = getComputedStyle(root);
    var accent = cs.getPropertyValue("--accent").trim();
    var ink = cs.getPropertyValue("--cta-text").trim();
    console.log(
      "%c " + C.console.greeting + " ",
      "background:" + accent + ";color:" + ink + ";font:700 16px/2 system-ui,sans-serif;border-radius:6px;padding:2px 8px"
    );
    console.log(C.console.lines.join("\n"));
  }

  /* ---------- theme toggle ---------- */

  var toggle = doc.querySelector(".theme-toggle");
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return mq && mq.matches ? "dark" : "light";
  }

  function syncToggle() {
    var dark = currentTheme() === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? C.ui.themeToLight : C.ui.themeToDark);
  }

  toggle.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncToggle();
  });
  if (mq && mq.addEventListener) mq.addEventListener("change", syncToggle);
  syncToggle();

  /* ---------- scroll reveal ---------- */

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = doc.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (n) { n.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  }
})();
