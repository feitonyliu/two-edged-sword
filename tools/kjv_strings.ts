// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// KJV History's words that are shown translated (kjvSources.ts): each section's name and line, each
// source's dates and notes, and the tree's columns. Its names stay as they are, like module names. lang_test.ts checks
// src/lang/en/kjv.ts carries all of them; `node --experimental-strip-types tools/kjv_strings.ts`
// prints the ones it doesn't.

import { ERAS, FAMILIES, KJV, NT_TEXT, TIERS } from "../src/kjvSources.ts";

export function kjvStrings(): string[] {
  const out = new Set<string>();
  const add = (s: string | undefined) => s && /[A-Za-z]/.test(s) && out.add(s);
  for (const tier of [...TIERS, ...FAMILIES]) {
    add(tier.name);
    add(tier.hint);
    for (const s of tier.items) [s.date, s.note, s.kjv, s.nearNote].forEach(add);
  }
  [KJV.date, KJV.note, KJV.kjv, KJV.nearNote].forEach(add);
  Object.values(NT_TEXT).forEach(add);
  ERAS.forEach(([name]) => add(name));
  return [...out];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const en = (await import("../src/lang/en.ts")).default;
  for (const s of kjvStrings()) if (!(s in en)) console.log(JSON.stringify(s));
}
