"use strict";
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const root = path.join(__dirname, ".."), read = f => fs.readFileSync(path.join(root, f), "utf8");
const items = require("../js/items.js"), core = require("../js/core.js"), text = require("../js/i18n.js");
const curated = JSON.parse(read("data/docket.json")), html = read("index.html"), readme = read("README.md");

test("items.js matches data/docket.json", () => {
  assert.deepEqual(items.map(i => [i.id, i.files, i.status, i.title, i.what]), curated.map(i => [i.id, i.files, i.status, i.title, i.what]), "run scripts/build_docket.py");
});
test("ids and file numbers are unique", () => {
  const ids = items.map(i => i.id), files = items.flatMap(i => i.files);
  assert.equal(new Set(ids).size, ids.length); assert.equal(new Set(files).size, files.length);
});
test("every item has an official link, a sponsor and both languages", () => {
  for (const i of items) {
    assert.ok(i.sponsor, i.id);
    for (const o of i.official) assert.match(o.url, /^https:\/\/phila\.legistar\.com\//, i.id);
    for (const k of ["title", "what", "note"]) if (i[k]) { assert.ok(i[k].en, i.id); assert.ok(i[k].es, i.id); }
  }
});
test("status agrees with the record", () => {
  for (const i of items) {
    if (i.status === "heard") assert.ok(i.hearings.length, i.id + " is marked heard with no hearing");
    if (["none", "new", "related"].includes(i.status)) assert.equal(i.hearings.length, 0, i.id + " has a hearing on record");
    if (i.status === "law") assert.ok(i.signed && i.vote, i.id);
    if (i.status === "related" || i.id === "disabled-owned-business") assert.ok(i.note, i.id + " needs an explanation");
  }
});
test("every hearing rests on the official record or a transcript", () => {
  for (const i of items) for (const h of i.hearings) { assert.ok(h.basis === "record" || h.transcript, i.id); assert.ok(h.date >= i.filed, i.id); }
});
test("steps are in date order", () => {
  for (const i of items) { const d = core.steps(i).map(s => s.date); assert.deepEqual(d, [...d].sort(), i.id); }
});
test("English and Spanish text have the same keys, and the page uses only real ones", () => {
  assert.deepEqual(Object.keys(text.en).sort(), Object.keys(text.es).sort());
  for (const [, k] of html.matchAll(/data-i18n="([^"]+)"/g)) assert.ok(text.en[k], k);
  for (const i of items) assert.ok(text.en["s_" + i.status], i.status);
});
test("README and share-card numbers match the data", () => {
  const h = core.group(items, "hearings");
  assert.match(readme, new RegExp(`\\*\\*${h.length} hearings authorized, ${core.count(h, "heard")} found on the record\\*\\*`));
  assert.match(html, new RegExp(`drawer of ${h.length} folders, ${core.count(h, "heard")} stamped`));
});
test("verified date matches in the code, page and README", () => {
  const d = core.formatDate(core.VERIFIED, "en"); assert.ok(html.includes(d)); assert.ok(readme.includes(`**Data last verified:** ${d}`));
});
test("copy rules: identity-first, no em dashes", () => {
  const copy = JSON.stringify([text.en, curated.map(i => [i.title.en, i.what.en, i.note])]).replace(/Commission on People with Disabilities|Office for People with Disabilities/g, "");
  assert.doesNotMatch(copy, /people with disabilit|persons with disabilit/i); assert.doesNotMatch(copy, /\u2014/);
});
test("language hash", () => { assert.equal(core.langFromHash("#lang=es"), "es"); assert.equal(core.langFromHash("#covid"), "en"); });
