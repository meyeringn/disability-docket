/* DOM wiring only. */
(function () {
  "use strict";
  var I = window.DD_ITEMS, C = window.DD_CORE, T = window.DD_TEXT, lang = C.langFromHash(location.hash);
  var $ = function (id) { return document.getElementById(id); };
  var t = function (k, v) { return C.fill(T[lang][k], v || {}); };
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (k === "text") n.textContent = attrs[k]; else if (attrs[k] != null) n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function stepText(s, i) {
    if (s.key === "filed") return t(i.cosponsors > 1 ? "filedCo" : i.cosponsors ? "filedCo1" : "filed", { who: i.sponsor, n: i.cosponsors });
    return s.vote ? t("passedVote", { v: s.vote }) : t(s.key);
  }
  function folder(i) {
    return el("article", { class: "folder", id: i.id, tabindex: "-1", "aria-labelledby": "t-" + i.id }, [
      el("p", { class: "folder__tab", text: i.files.join(" + ") }),
      el("div", { class: "folder__body" }, [
        el("div", { class: "folder__head" }, [el("h3", { id: "t-" + i.id, text: i.title[lang] }), el("p", { class: "stamp stamp--" + i.status, text: t("s_" + i.status) })]),
        el("p", { text: i.what[lang] }),
        i.note ? el("p", { class: "note", text: i.note[lang] }) : null,
        i.wait != null ? el("p", { class: "wait", text: t("wait", { n: i.wait }) }) : null,
        el("details", {}, [
          el("summary", {}, [t("history"), el("span", { class: "vh", text: ": " + i.title[lang] })]),
          el("ol", { class: "steps" }, C.steps(i).map(function (s) {
            return el("li", {}, [el("span", { class: "steps__d", text: C.formatDate(s.date, lang) }), el("span", {}, [
              stepText(s, i), s.committee ? el("span", { lang: "en", class: "small", text: " " + s.committee }) : null,
              s.transcript ? " " : null, s.transcript ? el("a", { href: s.transcript, "aria-label": t("transcript") + ", " + C.formatDate(s.date, lang) }, [t("transcript")]) : null])]);
          })),
          el("p", { class: "small" }, [el("strong", { text: t("officialTitle") + ": " }), el("span", { lang: "en", text: i.official[0].title })])
        ]),
        el("p", { class: "links" }, i.official.map(function (o) { return el("a", { href: o.url, text: t("official", { f: o.file }) }); })
          .concat(i.extra.map(function (x) { return el("a", { href: x.url, text: x[lang] }); })))
      ])
    ]);
  }
  function render() {
    document.documentElement.lang = lang; document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    var b = $("langBtn"); b.textContent = lang === "es" ? "English" : "Español"; b.lang = lang === "es" ? "en" : "es";
    $("verified").textContent = C.formatDate(C.VERIFIED, lang);
    var h = C.group(I, "hearings"), v = { n: h.length };
    ["heard", "related", "none", "new"].forEach(function (s) { v[s] = C.count(h, s); });
    $("hDrawer").textContent = t("drawerTitle", v); $("drawerLine").textContent = t("drawerLine", v);
    $("tabs").replaceChildren.apply($("tabs"), h.slice().reverse().map(function (i) {
      return el("li", {}, [el("a", { href: "#" + i.id, class: "tab tab--" + i.status }, [el("span", { class: "tab__n", text: i.files[0] }), el("span", { class: "tab__t", text: " " + i.title[lang] + " " }), el("span", { class: "tab__s", text: t("s_" + i.status) })])]);
    }));
    ["hearings", "bills", "statements"].forEach(function (g) { $("list-" + g).replaceChildren.apply($("list-" + g), C.group(I, g).map(folder)); });
  }
  $("langBtn").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    history.replaceState(null, "", lang === "es" ? "#lang=es" : location.pathname);
    render();
  });
  /* Folder links keep the language, so handle them here instead of changing the address. */
  $("tabs").addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    e.preventDefault(); var f = $(a.getAttribute("href").slice(1)); f.scrollIntoView(); f.focus({ preventScroll: true });
  });
  render();
  if (location.hash && !/lang=/.test(location.hash)) { var f = $(location.hash.slice(1)); if (f) f.scrollIntoView(); }
})();
