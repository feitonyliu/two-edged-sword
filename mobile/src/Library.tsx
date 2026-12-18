// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

import { deviceWord } from "./platform";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { useEffect, useState } from "react";
import { api, Kind, Module, Offer, save, saved, scene } from "./api";
import { Icon } from "./icons";
import { ImageViewer } from "./ImageViewer";
import { NavButtons } from "./NavButtons";
import { Ref } from "../../src/bible";
import { renderHtml } from "../../src/esword";
import { LIBRARY_GROUPS, licenceOf } from "../../src/modules";
import { xrefModules } from "../../src/study";
import { bidiIsolate, t } from "../../src/i18n";

/** Where the downloads live: the GitHub release tagged `modules` (mobile/tools/modules_release.py). */
const RELEASE = "https://github.com/waynetd777/two-edged-sword/releases/download/modules/";

/** Where downloads come from: the release, or (debug builds) the local copy last given as modules=<url>. */
export function downloadsBase() {
  const b = saved<string | null>("modulesBase", null);
  return b ? (b.endsWith("/") ? b : b + "/") : RELEASE;
}

type Group = "bibles" | "commentaries" | "dictionaries" | "books";
const GROUPS: { id: Group; name: string; kinds: Kind[] }[] = [
  { id: "bibles", name: "Bibles", kinds: ["bible"] },
  { id: "commentaries", name: "Commentaries", kinds: ["commentary"] },
  { id: "dictionaries", name: "Dictionaries", kinds: ["dictionary", "lexicon"] },
  { id: "books", name: "Books", kinds: ["reference", "devotional"] },
];

/** A tab's modules under the desktop Library's headings (modules.ts): cross-references apart from the
 *  commentaries, lexicons from the dictionaries, maps, reference books and devotionals from one another.
 *  `label` is empty for the tab's own kind. */
function sections<T extends { id: string; kind: Kind; title: string; features?: string[] }>(group: Group, items: T[]) {
  let out: { label: string; items: T[] }[] = [{ label: "", items }];
  if (group === "commentaries") {
    const xs = xrefModules(items);
    out = [
      { label: "", items: items.filter((m) => !xs.includes(m)) },
      { label: "Cross-references", items: xs },
    ];
  } else if (group === "dictionaries")
    out = [
      { label: "", items: items.filter((m) => m.kind === "dictionary") },
      { label: "Lexicons", items: items.filter((m) => m.kind === "lexicon") },
    ];
  else if (group === "books")
    // A download says nothing of what it has, so a book of maps is known by its title.
    out = LIBRARY_GROUPS.map((g) => ({
      label: g.label,
      items: items.filter((m) => g.of({ ...m, features: m.features ?? (/\bmaps?\b|atlas/i.test(m.title) ? ["Maps"] : []) })),
    }));
  out = out.filter((x) => x.items.length);
  // One heading says nothing the tab doesn't, unless it's a kind apart (only cross-references, only lexicons).
  return out.length === 1 && group === "books" ? [{ label: "", items: out[0].items }] : out;
}

/** What a module's About says when it has nothing to say: "This commentary has no description." */
const noDescription = (kind: Kind) =>
  kind === "bible"
    ? t("This Bible has no description.")
    : kind === "commentary"
      ? t("This commentary has no description.")
      : kind === "dictionary"
        ? t("This dictionary has no description.")
        : kind === "lexicon"
          ? t("This lexicon has no description.")
          : kind === "devotional"
            ? t("This devotional has no description.")
            : t("This book has no description.");

const mb = (n: number) => t("{n} MB", { n: n >= 10e6 ? Math.round(n / 1e6) : (n / 1e6).toFixed(1) });
/** A download's sizes: to download, and once it's on the device. */
const sizes = (o: Offer) => t("{download} to download · {size} on the phone", { download: mb(o.gz), size: mb(o.size) });

interface Going {
  done: number;
  total: number;
  error?: string;
}

export function Library({
  modules,
  onChanged,
  onRead,
  onDictionary,
  onLexicon,
  onGo,
}: {
  modules: Module[];
  /** A verse in a module's About was tapped: opens it in Read. */
  onGo?: (r: Ref) => void;
  onChanged: () => void;
  onRead: (module: string) => void;
  /** Opens the dictionaries, at this one. */
  onDictionary: (module: string) => void;
  /** Opens Word Study, where every lexicon's entry for a number shows. */
  onLexicon: () => void;
}) {
  const [group, setGroup] = useState<Group>(() => saved("libraryGroup", "commentaries"));
  // The offer from last time draws at once; the release is asked again each time the app opens.
  const [offers, setOffers] = useState<Offer[]>(() => saved("offers", []));
  const [base, setBase] = useState(RELEASE);
  const [offline, setOffline] = useState<string | null>(null);
  const [going, setGoing] = useState<Record<string, Going>>({});
  const [removing, setRemoving] = useState<Module | null>(null);
  /** The About open: a module on the phone (read from it) or one to download (from the manifest). */
  const [about, setAbout] = useState<{ title: string; abbrev: string; kind: Kind; sub: string; html: string | null } | null>(null);
  /** Where a module on the phone came from: the app, the downloads, or brought in (AirDrop, Files). */
  const whence = (m: Module) =>
    m.source === "bundled" ? t("Built in") : offers.some((o) => o.file === m.file) ? t("Downloaded") : t("Added");
  const showAbout = (m: Module) => {
    setAbout({ title: m.title, abbrev: m.abbrev, kind: m.kind, sub: `${whence(m)} · ${mb(m.size)}`, html: null });
    api
      .moduleInfo(m.kind, m.id)
      .then((html) => setAbout((a) => (a && a.title === m.title ? { ...a, html } : a)))
      .catch(() => setAbout((a) => (a && a.title === m.title ? { ...a, html: "" } : a)));
  };
  /** A download's About, from the manifest; its cover is fetched, and shown once it comes. */
  const showOffer = (o: Offer) => {
    const info = o.info ?? "";
    setAbout({ title: o.title, abbrev: o.abbrev, kind: o.kind, sub: sizes(o), html: info });
    if (!o.cover || !info.includes('<img src="cover">')) return;
    const type = `image/${o.cover.split(".").pop()}`;
    api
      .fetchBytes(downloadsBase() + o.cover)
      .then(
        (buf) =>
          new Promise<string>((done) => {
            const r = new FileReader();
            r.onload = () => done(r.result as string);
            r.readAsDataURL(new Blob([buf], { type }));
          }),
      )
      .then((src) =>
        setAbout((a) => (a && a.title === o.title ? { ...a, html: info.replace('<img src="cover">', `<img src="${src}">`) } : a)),
      )
      .catch(() => {});
  };
  const InfoButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <button className="infobtn" aria-label={t("About {name}", { name: label })} onClick={onClick}>
      <Icon name="info" size={20} />
    </button>
  );
  const [toStart, setGet] = useState<Offer | null>(null);
  /** A picture from an About (its cover), open in the viewer. */
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => save("libraryGroup", group), [group]);
  useEffect(() => {
    // Debug builds can point at a local copy of the release: TES_SCENE=modules=http://localhost:8000/
    scene.then((sc) => {
      // Debug: about opens the first module's About on the phone.
      // aboutget: the About of the last module to download, with its cover fetched.
      // pick: Add from Files tapped, the picker open.
      if (sc.includes("pick"))
        setTimeout(
          () => [...document.querySelectorAll<HTMLButtonElement>("button")].find((b) => b.textContent === "Add from Files")?.click(),
          2000,
        );
      // aboutcover: then its cover tapped, open in the viewer.
      if (sc.includes("aboutcover")) setTimeout(() => document.querySelector<HTMLImageElement>(".prose.about img")?.click(), 3500);
      if (sc.includes("aboutget")) setTimeout(() => [...document.querySelectorAll<HTMLButtonElement>(".infobtn")].pop()?.click(), 4000);
      else if (sc.includes("about")) setTimeout(() => document.querySelector<HTMLButtonElement>(".infobtn")?.click(), 1500);
      const grp = sc.find((x) => x.startsWith("group="))?.slice(6) as Group | undefined;
      if (grp && GROUPS.some((x) => x.id === grp)) setGroup(grp);
      // A debug build can use a local copy of the downloads (modules=<url>), and remembers it, so the app opened from the home screen keeps using it.
      const b = sc.find((x) => x.startsWith("modules="))?.slice(8) ?? saved<string | null>("modulesBase", null);
      if (sc.some((x) => x.startsWith("modules="))) save("modulesBase", b);
      const url = b ? (b.endsWith("/") ? b : b + "/") : RELEASE;
      setBase(url);
      api
        .fetchManifest(url + "manifest.json")
        .then((text) => {
          const m = JSON.parse(text) as { modules: Offer[] };
          setOffers(m.modules);
          save("offers", m.modules);
          setOffline(null);
          // Debug: get=<file> starts that download, for testing without a tap.
          const want = sc.find((x) => x.startsWith("get="))?.slice(4);
          const o = want && m.modules.find((x) => x.file === want);
          if (o) setGet(o);
        })
        .catch((e) => setOffline(String(e)));
    });
    const un = listen<{ file: string; done: number; total: number }>("download", (e) =>
      setGoing((g) => (g[e.payload.file] ? { ...g, [e.payload.file]: { done: e.payload.done, total: e.payload.total } } : g)),
    );
    return () => {
      un.then((f) => f());
    };
  }, []);

  const get = (o: Offer) => {
    setGoing((g) => ({ ...g, [o.file]: { done: 0, total: o.size } }));
    api
      .download(base + o.file + ".gz", o.file, o.sha256, o.size)
      .then(() => {
        setGoing((g) => {
          const { [o.file]: _, ...rest } = g;
          return rest;
        });
        onChanged();
      })
      .catch((e) =>
        setGoing((g) => {
          if (String(e) === "cancelled") {
            const { [o.file]: _, ...rest } = g;
            return rest;
          }
          return { ...g, [o.file]: { done: 0, total: o.size, error: String(e) } };
        }),
      );
  };
  useEffect(() => {
    if (toStart) get(toStart);
  }, [toStart]); // eslint-disable-line react-hooks/exhaustive-deps
  const remove = (m: Module) => {
    setRemoving(null);
    api
      .removeModule(m.file)
      .then(onChanged)
      .catch(() => {});
  };

  const g = GROUPS.find((x) => x.id === group)!;
  const byTitle = (a: { title: string }, b: { title: string }) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
  const here = modules.filter((m) => g.kinds.includes(m.kind)).sort(byTitle);
  const have = new Set(modules.map((m) => m.file));
  const toGet = offers.filter((o) => g.kinds.includes(o.kind) && !have.has(o.file)).sort(byTitle);
  const used = modules.reduce((n, m) => n + m.size, 0);

  return (
    <>
      <header className="topbar">
        <NavButtons />
        <h1 className="bartitle">{t("Library")}</h1>
        <span className="spacer" />
        <span className="m" style={{ paddingRight: 4 }}>
          {t("{size} used", { size: mb(used) })}
        </span>
      </header>
      <div className="results">
        <div className="seg fit" role="tablist" style={{ margin: "0 0 14px" }}>
          {GROUPS.map((x) => (
            <button key={x.id} role="tab" aria-selected={group === x.id} onClick={() => setGroup(x.id)}>
              {t(x.name)}
            </button>
          ))}
        </div>

        <div className="card flush" style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", padding: "8px 10px 0 14px" }}>
            <p className="label" style={{ margin: 0, flex: 1 }}>
              {deviceWord === "phone" ? t("On this phone") : t("On this tablet")}
            </p>
            {/* A module from elsewhere (AirDropped to Downloads, iCloud Drive, a USB stick): chosen in the system's
                picker, copied to the Inbox, and taken in by App.tsx, which says what came. */}
            <button
              className="mini accent"
              onClick={() =>
                invoke<{ count: number }>("plugin:tes-native|pick_modules")
                  .then((r) => r.count && window.dispatchEvent(new CustomEvent("tes-inbox", { detail: { count: r.count } })))
                  .catch((e) => invoke("log", { msg: `pick_modules: ${e}` }))
              }
            >
              {t("Add from Files")}
            </button>
          </div>
          {here.length ? (
            sections(group, here).flatMap((sec) => [
              sec.label && (
                <p key={sec.label} className="label sub">
                  {t(sec.label)}
                </p>
              ),
              ...sec.items.map((m) => (
                <div key={m.file} className="row">
                  <span className="grow" style={{ display: "flex", flexDirection: "column", padding: "8px 0" }}>
                    <span dir="auto">{m.title}</span>
                    <span className="m">
                      {whence(m)} · {mb(m.size)}
                    </span>
                  </span>
                  <InfoButton label={m.title} onClick={() => showAbout(m)} />
                  {m.kind !== "bible" && m.kind !== "commentary" && (
                    <button
                      className="mini accent"
                      onClick={() => (m.kind === "dictionary" ? onDictionary(m.id) : m.kind === "lexicon" ? onLexicon() : onRead(m.id))}
                    >
                      {m.kind === "reference" || m.kind === "devotional" ? t("Read") : t("Open")}
                    </button>
                  )}
                  {m.source === "app" && (
                    <button className="round danger" aria-label={t("Remove {title}", { title: m.title })} onClick={() => setRemoving(m)}>
                      <Icon name="trash" size={18} />
                    </button>
                  )}
                </div>
              )),
            ])
          ) : (
            <p className="empty" style={{ padding: "0 14px 12px" }}>
              {t("None yet.")}
            </p>
          )}
        </div>

        <div className="card flush">
          <p className="label" style={{ padding: "12px 14px 4px", margin: 0 }}>
            {t("To download")}
          </p>
          {sections(group, toGet).flatMap((sec) => [
            sec.label && (
              <p key={sec.label} className="label sub">
                {t(sec.label)}
              </p>
            ),
            ...sec.items.map((o) => {
              const d = going[o.file];
              return (
                <div key={o.file} className="row">
                  <span className="grow" style={{ display: "flex", flexDirection: "column", gap: 4, padding: "8px 0", minWidth: 0 }}>
                    <span dir="auto">{o.title}</span>
                    {d && !d.error ? (
                      <span className="progress">
                        <span style={{ width: `${Math.min(100, (d.done / Math.max(1, d.total)) * 100)}%` }} />
                      </span>
                    ) : (
                      <span className="m" style={d?.error ? { color: "var(--red)" } : undefined}>
                        {d?.error ? t("Couldn't download: {error}", { error: d.error }) : sizes(o)}
                      </span>
                    )}
                  </span>
                  <InfoButton label={o.title} onClick={() => showOffer(o)} />
                  {d && !d.error ? (
                    <button
                      className="mini"
                      aria-label={t("Stop downloading {title}", { title: o.title })}
                      onClick={() => api.cancelDownload(o.file)}
                    >
                      ✕
                    </button>
                  ) : (
                    <button className="round" aria-label={t("Download {title}", { title: o.title })} onClick={() => get(o)}>
                      <Icon name="download" size={18} />
                    </button>
                  )}
                </div>
              );
            }),
          ])}
          {!toGet.length && (
            <p className="empty" style={{ padding: "0 14px 12px" }}>
              {offers.length ? t("You have them all.") : offline ? t("The downloads can't be reached just now.") : t("Looking…")}
            </p>
          )}
        </div>
        {offline && offers.length > 0 && (
          <p className="m" style={{ marginTop: 10 }}>
            {t("Offline: this is the list from last time.")}
          </p>
        )}
        <p className="m" style={{ marginTop: 12, lineHeight: 1.5 }}>
          {t(
            "The downloads are in the public domain or under an open licence, built for Two-edged Sword from their original sources. A module you add yourself keeps its own terms. Each one's About (ⓘ) says which.",
          )}
        </p>
      </div>

      {about && (
        <>
          <div className="scrim" onClick={() => setAbout(null)} />
          <section className="sheet tall" aria-label={t("About {name}", { name: about.title })}>
            <div className="grab" onClick={() => setAbout(null)}>
              <span />
            </div>
            <div className="shead">
              <h2 dir="auto" style={{ flex: 1, textAlign: "start" }}>
                {about.title}
              </h2>
              <button className="done" onClick={() => setAbout(null)}>
                {t("Done")}
              </button>
            </div>
            <div className="sbody">
              <p className="m" style={{ marginTop: 0 }}>
                {/* Its terms, as its About text gives them (modules.ts), once that's read. */}
                {about.html?.trim() ? `${t(licenceOf({ abbrev: about.abbrev, info: about.html }))} · ` : ""}
                {about.sub}
              </p>
              {about.html === null ? (
                <p className="empty">{t("Opening…")}</p>
              ) : about.html.trim() ? (
                // Laid out in the direction of the module's own words, whatever the interface's (as the desktop's About).
                <div className="prose about" dir="auto">
                  {renderHtml(about.html, {
                    onImage: setImage,
                    onRef: onGo
                      ? (r) => {
                          setAbout(null);
                          onGo(r);
                        }
                      : undefined,
                  })}
                </div>
              ) : (
                <p className="empty">{noDescription(about.kind)}</p>
              )}
            </div>
          </section>
        </>
      )}

      {removing && (
        <>
          <div className="scrim" onClick={() => setRemoving(null)} />
          <section className="sheet" aria-label={t("Remove")} style={{ padding: "16px 16px calc(var(--bottom) + 16px)" }}>
            <p style={{ margin: "0 0 14px", fontSize: 16 }}>
              {t("Remove {title}? It frees {size}, and you can download it again.", {
                title: bidiIsolate(removing.title),
                size: mb(removing.size),
              })}
            </p>
            <div className="actions">
              <button className="secondary" onClick={() => setRemoving(null)}>
                {t("Keep")}
              </button>
              <button className="primary danger" onClick={() => remove(removing)}>
                {t("Remove")}
              </button>
            </div>
          </section>
        </>
      )}
      {image && <ImageViewer src={image} onClose={() => setImage(null)} />}
    </>
  );
}
