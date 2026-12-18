// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// ☰ › Help: the phone's guide (mobile/docs/guide.md), built in, a folding section per `##`. Parts
// marked <!-- ios --> … <!-- /ios --> or <!-- android --> … <!-- /android --> show on that platform only. The
// Markdown is made HTML as the desktop's help makes its guides' (src/helpMd.ts). Translations are in
// mobile/docs/<lang>/guide.md, with the English guide's `##` sections in the same order.

import { useEffect, useState, useSyncExternalStore } from "react";
import { scene } from "./api";
import { escHtml as esc } from "../../src/dom";
import { forPlatform, mdHtml } from "../../src/helpMd";
import { getLang, isRtl, type Lang, useT } from "../../src/i18n";
import { ANDROID } from "./platform";
import GUIDE from "../docs/guide.md?raw";

/** The guide's translations, mobile/docs/<lang>/guide.md, each loaded when its language is chosen. */
const TRANSLATED = import.meta.glob<string>("../docs/*/guide.md", { query: "?raw", import: "default" });

/** Bold and `code`. */
const inline = (t: string) =>
  esc(t)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const toHtml = (md: string) => mdHtml(md, inline);

interface Guide {
  intro: string;
  sections: { title: string; html: string }[];
  dir: "ltr" | "rtl";
}

function parse(guide: string, dir: Guide["dir"]): Guide {
  const md = forPlatform(guide.replace(/^<!-- source:.*\n/, ""), [ANDROID ? "ios" : "android"], ["ios", "android"]);
  const parts = md.split(/^## /m);
  return {
    intro: toHtml(parts[0].replace(/^\s*# .*\n/, "")),
    sections: parts.slice(1).map((p) => {
      const nl = p.indexOf("\n");
      return { title: p.slice(0, nl).trim(), html: toHtml(p.slice(nl + 1)) };
    }),
    dir,
  };
}

const EN = parse(GUIDE, "ltr");
/** Each language's guide once loaded; English for a language without one, or one whose sections don't line up. */
const loaded = new Map<Lang, Guide>([["en", EN]]);
const listeners = new Set<() => void>();

function load(l: Lang) {
  if (loaded.has(l)) return;
  loaded.set(l, EN);
  const get = TRANSLATED[`../docs/${l}/guide.md`];
  if (!get) return;
  void get().then((md) => {
    const g = parse(md, isRtl(l) ? "rtl" : "ltr");
    if (g.sections.length !== EN.sections.length) return;
    loaded.set(l, g);
    listeners.forEach((f) => f());
  });
}

function useGuide(): Guide {
  useT();
  const l = getLang();
  load(l);
  return useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    () => loaded.get(l) ?? EN,
  );
}

export function Help() {
  const g = useGuide();
  /** The open section, by its place in the guide, the same in every language. */
  const [open, setOpen] = useState<number | null>(null);
  // Debug: help=<English section title> opens that section.
  useEffect(() => {
    scene.then((sc) => {
      const h = sc.find((x) => x.startsWith("help="));
      const at = h ? EN.sections.findIndex((s) => s.title === decodeURIComponent(h.slice(5))) : -1;
      if (at >= 0) setOpen(at);
    });
  }, []);
  return (
    <div className="help" dir={g.dir}>
      <div className="prose" dangerouslySetInnerHTML={{ __html: g.intro }} />
      <div className="card flush">
        {g.sections.map((s, i) => (
          <details key={i} open={open === i} onToggle={(e) => (e.currentTarget.open ? setOpen(i) : open === i && setOpen(null))}>
            <summary className="row">
              <span className="grow">{s.title}</span>
            </summary>
            <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
          </details>
        ))}
      </div>
    </div>
  );
}
