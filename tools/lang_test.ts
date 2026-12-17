// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// Guards the language graph the tests and tools load with Node:
// node --experimental-strip-types tools/lang_test.ts
// Node's type-stripping only resolves imports that end in .ts, so an extensionless import added
// anywhere in src/lang (or in i18n.ts, which they reach through) breaks this and not the bundler.

import assert from "node:assert/strict";
import { test } from "node:test";
import { DICTS } from "../src/lang/index.ts";
import en from "../src/lang/en.ts";

test("every language loads under node and carries English's keys", () => {
  assert.ok(Object.keys(en).length > 1000, "the English dictionary looks truncated");
  const locs = Object.keys(DICTS);
  assert.equal(locs.length, 55, "expected 55 interface languages besides English");
  for (const loc of locs) {
    const missing = Object.keys(en).filter((k) => !(k in DICTS[loc]!));
    assert.deepEqual(missing, [], `${loc} is missing ${missing.length} key(s): ${missing.slice(0, 3).join(", ")}`);
  }
});
