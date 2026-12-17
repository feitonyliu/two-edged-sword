// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// Tests of references found in ordinary text (src/refs.ts), run with Node:
// node --experimental-strip-types tools/refs_test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import { findRefs } from "../src/refs.ts";

const at = (text: string, loose = false) => findRefs(text, loose).map((h) => h.ref);

test("references inside sentences, with the sentence left alone", () => {
  const hits = at("See John 3:16 and Rom 8:28-30 today");
  assert.equal(hits.length, 2);
  assert.deepEqual({ ...hits[0], index: undefined }, { book: 43, chapter: 3, verse: 16, to: undefined, toChapter: undefined, index: undefined });
  assert.deepEqual({ ...hits[1], index: undefined }, { book: 45, chapter: 8, verse: 28, to: 30, toChapter: undefined, index: undefined });
});

test("the spoken forms", () => {
  assert.deepEqual(at("1 John 5, verse 4")[0], { book: 62, chapter: 5, verse: 4, to: undefined, toChapter: undefined });
  assert.deepEqual(at("Job 19, verses 25 to 27")[0], { book: 18, chapter: 19, verse: 25, to: 27, toChapter: undefined });
  assert.deepEqual(at("Genesis chapter 3:1 - 5")[0], { book: 1, chapter: 3, verse: 1, to: 5, toChapter: undefined });
});

test("a range into a later chapter", () => {
  assert.deepEqual(at("Mat 5:3-7:29")[0], { book: 40, chapter: 5, verse: 3, to: 29, toChapter: 7 });
});

test("a chapter alone: full names only, unless loose", () => {
  assert.equal(at("Hebrews 11").length, 1); // full name: a whole chapter
  assert.equal(at("Dan 4").length, 0); // too eager for links
  assert.deepEqual(at("Dan 4", true)[0], { book: 27, chapter: 4, verse: undefined, to: undefined, toChapter: undefined });
  assert.deepEqual(at("Jude 5")[0], { book: 65, chapter: 1, verse: 5, to: undefined, toChapter: undefined });
});

test("a number before the book is the book's, not the sentence's", () => {
  const hits = findRefs("In 1 Peter 1:22");
  assert.equal(hits.length, 1);
  assert.deepEqual(hits[0].ref, { book: 60, chapter: 1, verse: 22, to: undefined, toChapter: undefined });
  assert.equal(hits[0].index, 3); // the link starts at "1 Peter", not at "In"
});

test("text without references yields nothing", () => {
  assert.deepEqual(at("chapter 3 of the book"), []);
  assert.deepEqual(at("1234 and :56"), []);
});
