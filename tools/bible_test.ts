// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// Tests of the canon and its references (src/bible.ts), run with Node:
// node --experimental-strip-types tools/bible_test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import { apocryphaName, findBook, fmtRef, isApocrypha, mentionsPassage, parseRef, psalmLabel, refOverlaps, stepChapter } from "../src/bible.ts";

test("findBook takes names, abbreviations and unambiguous prefixes", () => {
  assert.equal(findBook("rom"), 45);
  assert.equal(findBook("Ro"), 45);
  assert.equal(findBook("gene"), 1);
  assert.equal(findBook("phi"), 50); // Philippians comes first of the two it could be
  assert.equal(findBook("psalm"), 19);
  assert.equal(findBook(""), undefined);
  assert.equal(findBook("xyz"), undefined);
});

test("parseRef reads the ways references are typed", () => {
  assert.deepEqual(parseRef("rom 8 28"), { book: 45, chapter: 8, verse: 28 });
  assert.deepEqual(parseRef("Rom 8:28-30"), { book: 45, chapter: 8, verse: 28, to: 30 });
  assert.deepEqual(parseRef("Joh 3"), { book: 43, chapter: 3 });
  assert.deepEqual(parseRef("Mat 5:3-7:29"), { book: 40, chapter: 5, verse: 3, to: 29, toChapter: 7 });
  assert.deepEqual(parseRef("jude 5"), { book: 65, chapter: 1, verse: 5 }); // one-chapter book
  assert.deepEqual(parseRef("psalm 151"), { book: 19, chapter: 151 }); // the Apocrypha's extra psalm
  assert.equal(parseRef("Genesis 51"), undefined);
  assert.equal(parseRef("open the window"), undefined);
});

test("fmtRef writes them back, in any style", () => {
  assert.equal(fmtRef({ book: 1, chapter: 5, verse: 3, to: 7 }), "Genesis 5:3–7");
  assert.equal(fmtRef({ book: 19, chapter: 23 }), "Psalms 23");
  assert.equal(fmtRef({ book: 40, chapter: 5, verse: 3, to: 29, toChapter: 7 }, "short"), "Mt 5:3–7:29");
  assert.equal(fmtRef({ book: 1, chapter: 5 }, "esword"), "Gen 5");
  assert.equal(fmtRef({ book: 1, chapter: 5 }, "long", () => "1. Mose"), "1. Mose 5");
});

test("refOverlaps spans chapters and verses as journals mean them", () => {
  const range = parseRef("Gen 5:3-7")!;
  assert.ok(refOverlaps(range, { book: 1, chapter: 5, verse: 5 }));
  assert.ok(!refOverlaps(range, { book: 1, chapter: 5, verse: 8 }));
  const over = parseRef("Mat 5:3-7:29")!;
  assert.ok(refOverlaps(over, { book: 40, chapter: 6, verse: 1 }));
  assert.ok(!refOverlaps(over, { book: 40, chapter: 8 }));
  assert.ok(mentionsPassage({ verses: ["John 3:16–18"] }, { book: 43, chapter: 3, verse: 17 }));
  assert.ok(!mentionsPassage({ verses: ["John 3:16–18"] }, { book: 43, chapter: 3, verse: 20 }));
});

test("the canon's edges step and flag as expected", () => {
  assert.deepEqual(stepChapter(40, 1, 1, null), [40, 2]);
  assert.deepEqual(stepChapter(1, 50, 1, null), [2, 1]); // Genesis into Exodus
  assert.equal(stepChapter(66, 22, 1, null), undefined); // after Revelation
  assert.equal(stepChapter(1, 1, -1, null), undefined); // before Genesis
  assert.ok(isApocrypha(67));
  assert.ok(isApocrypha(19, 151)); // Psalm 151 hangs off the Psalter
  assert.ok(!isApocrypha(19, 150));
  assert.equal(apocryphaName(19, 151), "Psalm 151");
  assert.equal(apocryphaName(27, 13), "Susanna");
  assert.equal(apocryphaName(17, 14), "Additions to Esther");
  assert.equal(psalmLabel("Psalms 23"), "Psalm 23");
});
