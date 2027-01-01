/* Pure functions, no DOM. */
(function (root) {
  "use strict";
  var api = {
    VERIFIED: "2026-12-31",
    group: function (items, g) { return items.filter(function (i) { return i.group === g; }); },
    count: function (items, status) { return items.filter(function (i) { return i.status === status; }).length; },
    formatDate: function (iso, lang) {
      var p = iso.split("-").map(Number);
      return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(p[0], p[1] - 1, p[2])));
    },
    fill: function (s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }); },
    /* The record in date order. Each step is {key, date, ...}; i18n.js turns the key into words. */
    steps: function (i) {
      var s = [{ key: "filed", date: i.filed }];
      i.taken_up.forEach(function (d) { s.push({ key: "takenUp", date: d }); });
      i.hearings.forEach(function (h) { s.push({ key: "hearing", date: h.date, committee: h.committee, transcript: h.transcript }); });
      if (i.acted) s.push({ key: i.group === "hearings" ? "authorized" : i.group === "bills" ? "passed" : "adopted", date: i.acted, vote: i.vote });
      if (i.signed) s.push({ key: "signed", date: i.signed });
      if (i.status === "voters") s.push({ key: "voted", date: "2023-11-07" });
      return s.map(function (x, n) { return [x, n]; }).sort(function (a, b) { return a[0].date < b[0].date ? -1 : a[0].date > b[0].date ? 1 : a[1] - b[1]; }).map(function (x) { return x[0]; });
    },
    langFromHash: function (hash) { return /(^#|&)lang=es(&|$)/.test(hash || "") ? "es" : "en"; }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.DD_CORE = api;
})(this);
