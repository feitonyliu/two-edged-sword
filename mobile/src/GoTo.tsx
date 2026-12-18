// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

import { deviceWord } from "./platform";
import { useEffect, useState } from "react";
import { scene, type Module } from "./api";
import { bookTitles, todayTitle } from "./DocView";
import { Mark, useBookmarks } from "./bookmarks";
import { APOCRYPHA, apocryphaName, book, BOOKS, BookSizes, isApocrypha, parseRef, Ref } from "../../src/bible";
import { Icon } from "./icons";
import { paraName } from "../../src/docref";
import { modDir, t } from "../../src/i18n";
import { bookName, fmtRefUI } from "../../src/booknames";

/** Book, then chapter, then verse; or type a reference ("rom 8 28"). */
export function GoTo({
  at,
  sizes,
  verseCount,
  onGo,
  onClose,
  bibleName,
  bookModules,
  startOnBooks,
  openDoc,
  onDoc,
  onLibrary,
}: {
  /** A Bible's abbreviation, shown beside a bookmark made in it. */
  bibleName: (id: string) => string;
  /** The reference books on the phone, for the Books side. */
  bookModules: Module[];
  startOnBooks?: boolean;
  /** The book open now: its chapters show first, this one marked. */
  openDoc?: { module: string; chapter: string } | null;
  onDoc: (module: string, chapter: string, para?: number) => void;
  /** Opens the Library, for more books. */
  onLibrary: () => void;
  at: { book: number; chapter: number };
  sizes: BookSizes | null;
  /** Verses in a chapter, for the verse step (asked of the Bible). */
  verseCount: (book: number, chapter: number) => number;
  onGo: (r: Ref) => void;
  onClose: () => void;
}) {
  const [b, setB] = useState<number | null>(null);
  const [c, setC] = useState<number | null>(null);
  const [typed, setTyped] = useState("");
  const [side, setSide] = useState<"bible" | "books" | "saved">(startOnBooks ? "books" : "bible");
  const bm = useBookmarks();
  useEffect(() => {
    scene.then((sc) => sc.includes("saved") && setSide("saved"));
  }, []);
  const open = (m: Mark) => (m.doc ? onDoc(m.doc.module, m.doc.chapter, m.doc.para) : m.ref && onGo(m.ref));
  const label = (m: Mark) => (m.doc ? `${m.doc.chapter}${m.doc.para ? ` ${paraName(m.doc.para)}` : ""}` : m.ref ? fmtRefUI(m.ref) : "");
  const where = (m: Mark) => (m.doc ? m.doc.title : m.bible ? bibleName(m.bible) : "");
  const [bk, setBk] = useState<Module | null>(() => (openDoc ? (bookModules.find((m) => m.id === openDoc.module) ?? null) : null));
  const [chapterTitles, setChapterTitles] = useState<string[] | null>(null);
  useEffect(() => {
    setChapterTitles(null);
    if (bk) bookTitles(bk.id).then(setChapterTitles);
  }, [bk]);
  const parsed = typed.trim() ? parseRef(typed) : undefined;
  const books = BOOKS.filter((x) => !sizes || sizes.has(x.n));
  // The Apocrypha, in a Bible that has it: between the Testaments, as the KJV of 1611 printed it.
  const apocrypha = APOCRYPHA.filter((x) => sizes?.has(x.n));
  const chapters = b ? (sizes?.get(b) ?? book(b).chapters) : 0;
  const verses = b && c ? verseCount(b, c) : 0;

  const grid = (n: number, on: (i: number) => void, current?: number, apo?: (i: number) => string | undefined) => (
    <div className="grid">
      {Array.from({ length: n }, (_, i) => i + 1).map((i) => (
        <button
          key={i}
          className={`${i === current ? "on" : ""} ${apo?.(i) ? "apo" : ""}`}
          aria-label={apo?.(i) ? t("{name} (Apocrypha)", { name: `${i}, ${apo(i)}` }) : undefined}
          onClick={() => on(i)}
        >
          {i}
        </button>
      ))}
    </div>
  );

  const title = side === "books" ? (bk ? bk.title : t("Go to")) : c && b ? `${bookName(b)} ${c}` : b ? bookName(b) : t("Go to");
  const back = () => {
    if (side === "books") return setBk(null);
    // A book of one chapter has no chapter step to go back to.
    if (!c || chapters === 1) setB(null);
    setC(null);
  };
  const deep = side === "books" ? !!bk : !!b;

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <section className="sheet tall" aria-label={t("Go to a passage")}>
        <div className="grab" onClick={onClose}>
          <span />
        </div>
        <div className="shead">
          {deep ? (
            <button className="done" onClick={back} aria-label={t("Back")}>
              ‹
            </button>
          ) : null}
          <h2 style={{ flex: 1 }}>
            <bdi>{title}</bdi>
          </h2>
          <button className="done" onClick={onClose}>
            {t("Done")}
          </button>
        </div>
        {!deep && (
          <div className="seg" role="tablist" style={{ marginBottom: 10 }}>
            <button role="tab" aria-selected={side === "bible"} onClick={() => setSide("bible")}>
              {t("Bible")}
            </button>
            <button role="tab" aria-selected={side === "books"} onClick={() => setSide("books")}>
              {t("Books")}
            </button>
            <button role="tab" aria-selected={side === "saved"} onClick={() => setSide("saved")}>
              {t("Bookmarked")}
            </button>
          </div>
        )}
        {side === "bible" && !b && (
          <label className="filter">
            <Icon name="search" size={15} />
            <input
              placeholder={t("Type a reference, like rom 8 28")}
              aria-label={t("Type a reference")}
              dir={typed ? "auto" : undefined}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && parsed && onGo(parsed)}
              autoCorrect="off"
              autoCapitalize="off"
            />
          </label>
        )}
        <div className="sbody" style={{ userSelect: "none", WebkitUserSelect: "none" }}>
          {side === "saved" ? (
            <>
              <p className="label">{t("Bookmarks")}</p>
              {bm.list().length ? (
                <div className="list">
                  {bm.list().map((m) => (
                    <div key={m.at} className="row">
                      <button
                        className="grow"
                        style={{
                          border: "none",
                          background: "none",
                          textAlign: "start",
                          minHeight: 50,
                          padding: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                        }}
                        onClick={() => open(m)}
                      >
                        <span style={{ fontSize: 16 }} dir={m.doc ? "auto" : undefined}>
                          {label(m)}
                        </span>
                        <span className="m" dir={m.doc ? "auto" : undefined}>
                          <bdi>{where(m)}</bdi>
                        </span>
                      </button>
                      <button
                        className="mini"
                        aria-label={t("Remove the bookmark on {ref}", { ref: label(m) })}
                        onClick={() => bm.remove(m)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty">
                  {t("None yet. The bookmark button beside the study bar marks the selected verse; a book's chapter has one by its title.")}
                </p>
              )}
              {bm.recent().length > 0 && (
                <>
                  <p className="label" style={{ marginTop: 16 }}>
                    {t("Recent")}
                  </p>
                  <div className="list">
                    {bm.recent().map((m) => (
                      <button
                        key={m.at + label(m)}
                        className="row"
                        onClick={() => open(m.doc ? m : { ...m, ref: m.ref && { ...m.ref, to: undefined } })}
                      >
                        <span className="grow" style={{ display: "flex", flexDirection: "column", padding: "8px 0" }}>
                          <span dir={m.doc ? "auto" : undefined}>
                            {m.doc ? m.doc.chapter : m.ref ? fmtRefUI({ book: m.ref.book, chapter: m.ref.chapter }) : ""}
                          </span>
                          <span className="m">
                            {m.doc ? <bdi>{m.doc.title}</bdi> : ""}
                            {m.doc ? " · " : ""}
                            {new Date(m.at).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : side === "books" ? (
            !bk ? (
              <>
                {bookModules.length > 0 && (
                  <div className="list">
                    {bookModules.map((m) => (
                      <button key={m.id} className="row" onClick={() => setBk(m)}>
                        <span className="grow" dir="auto">
                          {m.title}
                        </span>
                        <span className="m">›</span>
                      </button>
                    ))}
                  </div>
                )}
                {!bookModules.length && (
                  <p className="empty">{deviceWord === "phone" ? t("No books on this phone yet.") : t("No books on this tablet yet.")}</p>
                )}
                <button className="fold" onClick={onLibrary}>
                  {bookModules.length ? t("Get more books from the Library") : t("Get books from the Library")} ›
                </button>
              </>
            ) : chapterTitles === null ? (
              <p className="empty">{t("Opening…")}</p>
            ) : (
              <div className="list">
                {chapterTitles.map((title) => {
                  const here = openDoc?.module === bk.id ? openDoc.chapter === title : title === todayTitle();
                  return (
                    <button
                      key={title}
                      className={`row ${here ? "on" : ""}`}
                      ref={here ? (el) => el?.scrollIntoView({ block: "center" }) : undefined}
                      onClick={() => onDoc(bk.id, title)}
                    >
                      <span className="grow" dir={modDir(bk)}>
                        {title}
                      </span>
                      {here && <span className="m">{openDoc?.module === bk.id ? t("Reading") : t("Today")}</span>}
                    </button>
                  );
                })}
              </div>
            )
          ) : parsed && !b ? (
            <div className="list">
              <button className="row" onClick={() => onGo(parsed)}>
                <span className="grow">{fmtRefUI({ book: parsed.book, chapter: parsed.chapter, verse: parsed.verse })}</span>
                <span className="m">{t("Go")} ›</span>
              </button>
            </div>
          ) : !b ? (
            [
              ["Old Testament", books.filter((x) => x.n <= 39)],
              ["Apocrypha", apocrypha],
              ["New Testament", books.filter((x) => x.n >= 40 && x.n <= 66)],
            ].map(([label, list]) =>
              (list as typeof books).length ? (
                <div key={label as string} style={{ marginBottom: 16 }}>
                  <p className={`label ${label === "Apocrypha" ? "apo" : ""}`}>{t(label as string)}</p>
                  <div className="grid books">
                    {(list as typeof books).map((x) => (
                      <button
                        key={x.n}
                        className={`${x.n === at.book ? "on" : ""} ${x.n > 66 ? "apo" : ""}`}
                        onClick={() => {
                          // A book of one chapter goes straight to its verses, as on the desktop.
                          setB(x.n);
                          if ((sizes?.get(x.n) ?? x.chapters) === 1) setC(1);
                        }}
                      >
                        {x.abbr}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null,
            )
          ) : !c ? (
            <>
              <p className="label">{t("Chapter")}</p>
              {grid(chapters, setC, b === at.book ? at.chapter : undefined, (i) =>
                b <= 66 && isApocrypha(b, i) ? (apocryphaName(b, i) ?? t("Apocrypha")) : undefined,
              )}
            </>
          ) : (
            <>
              <p className="label">{t("Verse")}</p>
              {verses ? grid(verses, (i) => onGo({ book: b, chapter: c, verse: i })) : null}
              <button className="fold" onClick={() => onGo({ book: b, chapter: c })}>
                {t("Whole chapter")} ›
              </button>
            </>
          )}
        </div>
      </section>
    </>
  );
}
