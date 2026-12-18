// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// Tests of the language layer (src/i18n.ts), run with Node:
// node --experimental-strip-types tools/i18n_test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import { intlLocale, pn, setLang, t } from "../src/i18n.ts";

// setLang writes the page's language and direction; node has no page, so give it one.
(globalThis as { document?: unknown }).document = { documentElement: {} };

test("English is the source: t fills and passes through", () => {
  setLang("en");
  assert.equal(t("Remove bookmark"), "Remove bookmark");
  assert.equal(t("{n} songs for today", { n: 3 }), "3 songs for today");
  assert.equal(t("Definitely not a key anywhere"), "Definitely not a key anywhere");
});

test("a language translates, and falls back to English per string", () => {
  setLang("de");
  assert.notEqual(t("Remove bookmark"), "Remove bookmark");
  assert.equal(t("Definitely not a key anywhere"), "Definitely not a key anywhere");
  assert.match(intlLocale(), /^de/);
});

test("plurals pick their form and keep {n}", () => {
  setLang("en");
  assert.equal(pn(1, "{n} song", "{n} songs", { n: 1 }), "1 song");
  assert.equal(pn(3, "{n} song", "{n} songs", { n: 3 }), "3 songs");
  setLang("zh-Hans");
  assert.ok(pn(3, "{n} song", "{n} songs", { n: 3 }).includes("3")); // one form for every number
  setLang("en");
});
