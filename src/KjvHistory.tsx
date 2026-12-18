// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AskPanel } from "./Ask";
import { useAssistant } from "./assistant";
import { isolateRanges, t } from "./i18n";
import { Icon } from "./icons";
import { Topbar } from "./Shell";
import { useApp } from "./state";
import { bibleSizes, Popover } from "./ui";
import {
  apocryphaIn,
  Bib,
  comparable,
  compareHint,
  compareTargets,
  Coverage,
  coverageOf,
  coverageText,
  EDGES,
  era,
  ERAS,
  FAMILIES,
  historyIntro,
  historySummary,
  KJV,
  lineOfDescent,
  matches,
  NT_TEXT,
  pairs,
  Source,
  the,
  TIERS,
  treeLines,
  View,
} from "./kjvSources";

/** Where the King James Version came from: the screen (kjvSources.ts has its content). */

/** "Compare with the RSV": the Bible beside each it came from, and the KJV, in Compare; or what's missing for it. */
function CompareButtons(p: { s: Source; bibles: Bib[]; onCompare: (ids: string[]) => void }) {
  const targets = compareTargets(p.s);
  if (!targets.length) return null;
  const can = comparable(p.s, p.bibles);
  return can.length ? (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
      {can.map(({ x, m, mine }) => (
        <button key={x.id} className="btn primary ks-compare" type="button" onClick={() => p.onCompare([m.id, mine.id])}>
          <Icon name="compare" size={13} />
          {t("Compare with {name}", { name: the(x.name) })}
        </button>
      ))}
    </div>
  ) : (
    <p style={{ margin: "4px 0 0", fontSize: 12.5, lineHeight: 1.5, color: "var(--muted)" }}>{compareHint(p.s, t)}</p>
  );
}

export function KjvHistoryScreen() {
  const app = useApp();
  const bibles = app.bibles;
  const [asking, setAsking] = useState(false);
  // Ask only with an AI tool installed (its button and panel go otherwise).
  const canAsk = useAssistant().available;
  const box = useRef<HTMLDivElement>(null);
  const cards = useRef(new Map<string, HTMLElement>());
  const [lines, setLines] = useState<{ a: string; b: string; d: string }[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [about, setAbout] = useState<{ s: Source; near: boolean; rect: DOMRect } | null>(null);
  // Before the KJV (where it came from) or after it (the Bibles since, as a family tree).
  const view = app.settings.historyView;
  const edges = EDGES[view];

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const draw = () => setLines(treeLines(view, el.getBoundingClientRect(), (id) => cards.current.get(id)?.getBoundingClientRect()));
    draw();
    // Drawn again when the diagram or any card changes size: a card widening (its chips, the
    // Apocrypha's A, arriving) moves the others in its row.
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    cards.current.forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [view]);

  // The hovered card's ancestors and descendants.
  const lit = hover ? lineOfDescent(edges, hover) : new Set<string>();
  const on = (id: string) => !hover || lit.has(id);

  // Closes a book open in Read, which would otherwise stay in front of the Bible (back returns to it).
  const open = (m: Bib) => {
    app.set({ bible: m.id });
    app.open(app.loc, "read");
  };
  // Which parts of the Bible each module covers, for the bars on the chips.
  const [cov, setCov] = useState<Record<string, Coverage>>({});
  // And what of the Apocrypha each has, for the yellow A beside it.
  const [apo, setApo] = useState<Record<string, string[]>>({});
  useEffect(() => {
    let live = true;
    Promise.all(bibles.map((b) => bibleSizes(b.id).then((sz) => [b.id, sz] as const)))
      .then((r) => {
        if (!live) return;
        setCov(Object.fromEntries(r.map(([id, sz]) => [id, coverageOf(new Set(sz.keys()))])));
        setApo(Object.fromEntries(r.map(([id, sz]) => [id, apocryphaIn(sz)]).filter(([, l]) => l.length)));
      })
      // Without them the chips just lack their bars and the A.
      .catch((e) => console.error("kjv-history", e));
    return () => {
      live = false;
    };
  }, [bibles]);
  // Not when the name already says: "Westminster Leningrad Codex (Hebrew OT)", "Rheims New Testament (1582)".
  const covTip = (m: Bib) =>
    cov[m.id] && coverageText(cov[m.id]) && !/\b(OT|NT|Old Testament|New Testament|Tanach)\b/i.test(m.title)
      ? ` (${coverageText(cov[m.id])})`
      : "";
  // `narrow` for the tree after the KJV, whose columns must fit the window.
  const card = (s: Source, wide = false, narrow = false) => {
    const { have, near } = matches(s, bibles);
    const status = have.length ? "have" : near.length ? "near" : "none";
    return (
      <div
        key={s.id}
        ref={(e) => {
          if (e) cards.current.set(s.id, e);
          else cards.current.delete(s.id);
        }}
        className={`ks-card ks-${status} ${wide ? "ks-main" : ""}`}
        style={{
          ...(narrow ? { width: 146 } : { minWidth: wide ? 300 : 168, width: "max-content", maxWidth: 340 }),
          opacity: on(s.id) ? 1 : 0.35,
        }}
        onMouseEnter={() => setHover(s.id)}
        onMouseLeave={() => setHover(null)}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 4 }}>
          <b style={{ font: wide && !narrow ? "500 19px/1.2 var(--display)" : "600 13px/1.25 var(--ui)", flexGrow: 1 }}>{s.name}</b>
          <button
            className="ibtn"
            type="button"
            aria-label={t("About {name}", { name: s.name })}
            title={t("About")}
            style={{ width: 20, height: 20, flexShrink: 0, margin: "-2px -6px 0 0" }}
            onClick={(e) => {
              e.stopPropagation();
              setAbout({ s, near: near.length > 0, rect: e.currentTarget.getBoundingClientRect() });
            }}
          >
            <Icon name="info" size={13} />
          </button>
        </div>
        <span className="n" style={{ fontSize: 11.5, display: "flex", alignItems: "center", gap: 6 }}>
          <bdi>{isolateRanges(t(s.date))}</bdi>
          {s.nt && (
            <span className="ks-nt" title={t("New Testament: {text}", { text: t(NT_TEXT[s.nt]) })}>
              {s.nt}
            </span>
          )}
        </span>
        {/* One resource to a line, but a Bible and its + edition (WLC, WLC+) side by side. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {pairs([
            ...have.map((m) => ({ m, kind: "have" as const })),
            ...near.map((m, i) => ({ m, kind: !have.length && i === 0 ? ("closest" as const) : ("rel" as const) })),
          ]).map((row) => (
            <div key={row[0].m.id} style={{ display: "flex", gap: 3, alignItems: "center" }}>
              {row.map(({ m, kind }, i) => {
                // Beside its plain edition, a + edition is just "+" (its name is in the tooltip).
                const label = i > 0 ? "+" : m.abbrev;
                return kind === "have" ? (
                  <button
                    key={m.id}
                    type="button"
                    className="ks-chip ks-chip-have"
                    title={t("Read {title}", { title: `${m.title}${covTip(m)}` })}
                    onClick={() => open(m)}
                  >
                    {i === 0 && <Icon name="check" size={11} />}
                    {label}
                  </button>
                ) : (
                  // The closest stands in for a text the library lacks; the rest are related.
                  <button
                    key={m.id}
                    type="button"
                    className={`ks-chip ${kind === "closest" ? "ks-chip-near" : "ks-chip-rel"}`}
                    title={
                      kind === "closest"
                        ? t("Closest: {title}", { title: `${m.title}${covTip(m)}` })
                        : t("Related: {title}", { title: `${m.title}${covTip(m)}` })
                    }
                    onClick={() => open(m)}
                  >
                    {i === 0 ? (kind === "closest" ? `${t("Closest")}: ` : `${t("Related")}: `) : ""}
                    {label}
                  </button>
                );
              })}
              {apo[row[0].m.id] && (
                <span
                  className="ks-apo"
                  title={t("Apocrypha in {bible}: {books}", { bible: row[0].m.abbrev, books: apo[row[0].m.id].join(", ") })}
                >
                  A
                </span>
              )}
            </div>
          ))}
          {!have.length && !near.length && <span className="ks-chip">{t("Not in library")}</span>}
          {/* Side by side in Compare with what it came from, and with the KJV. */}
          {comparable(s, bibles).length > 0 && (
            // As wide as the card the rest makes, wrapping, so the chips don't widen it.
            <div style={{ display: "flex", flexWrap: "wrap", gap: 3, width: 0, minWidth: "100%" }}>
              {comparable(s, bibles).map(({ x, m, mine }) => (
                <button
                  key={x.id}
                  type="button"
                  className="ks-chip ks-chip-cmp"
                  title={t("Compare {a} with {name} ({b}), side by side", { a: mine.abbrev, name: the(x.name), b: m.abbrev })}
                  onClick={(e) => {
                    e.stopPropagation();
                    app.compareWith([m.id, mine.id]);
                  }}
                >
                  <Icon name="compare" size={11} />
                  {t("vs {name}", { name: m.abbrev })}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const tier = (x: { name: string; hint: string; items: Source[] }) => (
    <section key={x.name} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <span className="label">{t(x.name)}</span>
        <span className="n" style={{ fontSize: 11.5 }}>
          <bdi>{t(x.hint)}</bdi>
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>{x.items.map((s) => card(s))}</div>
    </section>
  );

  return (
    <div className="main">
      <Topbar
        right={
          canAsk && (
            <button
              className={`btn ${asking ? "on" : ""}`}
              type="button"
              title={t("Ask about the KJV's history and sources")}
              onClick={() => setAsking(!asking)}
            >
              <Icon name="chat" />
              {t("Ask")}
            </button>
          )
        }
      />
      <div
        style={{
          flexGrow: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: asking && canAsk ? "minmax(0,1fr) 440px" : "minmax(0,1fr)",
        }}
      >
        <div className="scroll" style={{ overflow: "auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, padding: "20px 28px 0", flexWrap: "wrap" }}>
            <div style={{ flexGrow: 1, minWidth: 320 }}>
              <div className="seg" role="tablist" aria-label={t("View")} style={{ marginBottom: 12 }}>
                {(
                  [
                    ["before", t("Before the KJV")],
                    ["after", t("After the KJV")],
                  ] as [View, string][]
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    role="tab"
                    aria-selected={view === v}
                    className={view === v ? "on" : ""}
                    onClick={() => {
                      setHover(null);
                      setAbout(null);
                      app.set({ historyView: v });
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <h1 style={{ margin: 0, font: "500 30px/1.1 var(--display)" }}>
                {view === "before" ? t("Where the King James Version came from") : t("The English Bibles since the King James")}
              </h1>
              <div className="hint" style={{ fontSize: 12.5, marginTop: 6 }}>
                {historyIntro(view, bibles, t)}
              </div>
            </div>
            <span className="ks-chip ks-chip-have" style={{ cursor: "default" }}>
              {t("In library")}
            </span>
            {view === "before" && (
              <>
                <span className="ks-chip ks-chip-near" style={{ cursor: "default" }}>
                  {t("Closest")}
                </span>
                <span className="ks-chip ks-chip-rel" style={{ cursor: "default" }}>
                  {t("Related")}
                </span>
              </>
            )}
            <span className="ks-chip" style={{ cursor: "default" }}>
              {t("Not in library")}
            </span>
            {view === "before" ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <span className="ks-apo" style={{ cursor: "default" }}>
                  A
                </span>
                <span className="n">{t("Has the Apocrypha (hover for which)")}</span>
              </span>
            ) : (
              (["TR", "MT", "CT"] as const).map((k) => (
                <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5 }} title={NT_TEXT[k]}>
                  <span className="ks-nt">{k}</span>
                  <span className="n">{{ TR: t("Textus Receptus"), MT: t("Majority Text"), CT: t("Critical text") }[k]}</span>
                </span>
              ))
            )}
          </div>
          <div
            ref={box}
            style={{
              position: "relative",
              padding: view === "after" ? "22px 16px 40px" : "22px 24px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 44,
            }}
          >
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}>
              {lines.map((l, i) => {
                const hi = hover && lit.has(l.a) && lit.has(l.b);
                return (
                  <path
                    key={i}
                    d={l.d}
                    fill="none"
                    stroke={hi ? "var(--accent)" : "var(--border)"}
                    strokeWidth={hi ? 2 : 1.2}
                    opacity={hover && !hi ? 0.25 : 1}
                  />
                );
              })}
            </svg>
            {view === "before" ? (
              <>
                {TIERS.map(tier)}
                <div style={{ display: "flex", justifyContent: "center" }}>{card(KJV, true)}</div>
              </>
            ) : (
              // The KJV first, at the head of the families it began; a lane for each family, a column for each era.
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${ERAS.length + 1}, 146px)`,
                  columnGap: 18,
                  rowGap: 8,
                  alignItems: "start",
                  width: "max-content",
                  margin: "0 auto",
                }}
              >
                {[["1611"], ...ERAS].map(([name]) => (
                  <span
                    key={name}
                    className="label"
                    style={{ textAlign: "center", paddingBottom: 6, borderBottom: "1px solid var(--border)" }}
                  >
                    {isolateRanges(t(String(name)))}
                  </span>
                ))}
                <div style={{ gridColumn: 1, gridRow: 3 }}>{card(KJV, true, true)}</div>
                {FAMILIES.flatMap((f, i) => [
                  <div
                    key={f.name}
                    style={{ gridColumn: "2 / -1", gridRow: 2 + i * 2, display: "flex", gap: 10, alignItems: "baseline", marginTop: 14 }}
                  >
                    <span className="label">{t(f.name)}</span>
                    <span className="n" style={{ fontSize: 11.5 }}>
                      {t(f.hint)}
                    </span>
                  </div>,
                  ...ERAS.map((_, k) => (
                    <div
                      key={`${f.name}${k}`}
                      style={{ gridColumn: 2 + k, gridRow: 3 + i * 2, display: "flex", flexDirection: "column", gap: 10 }}
                    >
                      {f.items.filter((s) => era(s) === k).map((s) => card(s, false, true))}
                    </div>
                  )),
                ])}
              </div>
            )}
          </div>
        </div>
        {asking && canAsk && (
          <aside
            aria-label={t("Ask")}
            style={{
              borderInlineStart: "1px solid var(--border)",
              background: "var(--panel)",
              display: "flex",
              flexDirection: "column",
              minHeight: 0,
            }}
          >
            <AskPanel
              full
              source={t("KJV history")}
              about="Where the KJV came from"
              context={() => historySummary(bibles)}
              hint={t("The diagram's history and your library's sources go with the question.")}
              suggestions={[
                "Summarise how the KJV came to be",
                "Why did the translators follow the Bishops' Bible?",
                "Which of these sources should I add to my library next, and why?",
                "How does the Textus Receptus differ from the Greek behind modern translations?",
              ]}
            />
          </aside>
        )}
      </div>
      {about && (
        <Popover anchor={about.rect} onClose={() => setAbout(null)} width={360}>
          <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
            <div>
              <b style={{ font: "500 18px/1.2 var(--display)" }}>{about.s.name}</b>
              <div className="n" style={{ fontSize: 12 }}>
                <bdi>{isolateRanges(t(about.s.date))}</bdi>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>{isolateRanges(t(about.s.note))}</p>
            <span className="label" style={{ marginTop: 4 }}>
              {about.s.id === "kjv" ? t("The text") : t("For the KJV")}
            </span>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>{isolateRanges(t(about.s.kjv))}</p>
            {about.near && about.s.nearNote && (
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--muted)" }}>{isolateRanges(t(about.s.nearNote))}</p>
            )}
            <CompareButtons
              s={about.s}
              bibles={bibles}
              onCompare={(ids) => {
                setAbout(null);
                app.compareWith(ids);
              }}
            />
          </div>
        </Popover>
      )}
    </div>
  );
}
