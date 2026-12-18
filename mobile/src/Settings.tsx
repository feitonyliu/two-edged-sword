// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

import { READ_FONTS, READ_SIZE, READ_START, type ReadFont } from "../../src/reading";
import { READ_SAMPLE } from "../../src/reading";
import { WEBSITE } from "../../src/website";
import { isDark } from "../../src/dom";
import { bidiIsolate, LANGS, type Lang, pn, setLang, t, tIn, unchecked } from "../../src/i18n";
import { getVersion } from "@tauri-apps/api/app";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Icon } from "./icons";
import { continueChapter, continueEntry, player, sample, usePlayer, Voice, voices } from "./player";
import { Module, save, saved, scene } from "./api";
import { Reminder, syncReminders } from "./Reminder";
import { SyncSettings } from "./SyncSettings";
import { ANDROID, deviceWord, IPAD, voicesAt } from "./platform";

export interface Prefs {
  theme: "system" | "light" | "dark";
  font: ReadFont;
  size: number;
  red: boolean;
  /** Verses copied with their numbers, as the desktop's # beside Copy (settings.copyNumbers). */
  copyNumbers: boolean;
  /** The interface language: the device's own, or one chosen here. */
  language: "system" | Lang;
}

/** The device's language as one of the interface languages (zh-TW → zh-Hant, pt → pt-BR, no → nb), or English. */
export function deviceLang(tags: readonly string[] = navigator.languages ?? [navigator.language]): Lang {
  const ids = new Set(LANGS.map((l) => l.id));
  for (const tag of tags) {
    const loc = new Intl.Locale(tag);
    const lang = loc.language;
    if (lang === "zh") {
      const script = loc.maximize().script;
      return script === "Hant" ? "zh-Hant" : "zh-Hans";
    }
    if (lang === "pt") return "pt-BR";
    if (lang === "no" || lang === "nn") return "nb";
    if (lang === "fil") return "tl";
    if (ids.has(lang as Lang)) return lang as Lang;
  }
  return "en";
}

/** The reading fonts, the text size's limits and where they start are the desktop's (reading.ts). */
export const FONTS = READ_FONTS;

const DEFAULTS: Prefs = { theme: "system", language: "system", ...READ_START };

/** Settings as saved, each one checked: a font this version doesn't have (or anything else unknown) is
 *  the default, rather than a blank screen at launch. */
function checked(p: Partial<Prefs> | null): Prefs {
  const q = (p && typeof p === "object" ? p : {}) as Partial<Record<keyof Prefs, unknown>>;
  return {
    theme: q.theme === "light" || q.theme === "dark" || q.theme === "system" ? q.theme : DEFAULTS.theme,
    font: typeof q.font === "string" && Object.prototype.hasOwnProperty.call(FONTS, q.font) ? (q.font as Prefs["font"]) : DEFAULTS.font,
    size: typeof q.size === "number" && Number.isFinite(q.size) ? Math.min(READ_SIZE.max, Math.max(READ_SIZE.min, q.size)) : DEFAULTS.size,
    red: typeof q.red === "boolean" ? q.red : DEFAULTS.red,
    copyNumbers: typeof q.copyNumbers === "boolean" ? q.copyNumbers : DEFAULTS.copyNumbers,
    language: q.language === "system" || LANGS.some((l) => l.id === q.language) ? (q.language as Prefs["language"]) : DEFAULTS.language,
  };
}

let prefs: Prefs = checked(saved<Partial<Prefs>>("prefs", {}));
const watchers = new Set<() => void>();

/** Puts the settings on the page: the language (and its direction), the theme, the reading font and size, the red letters. */
export function applyPrefs(given = prefs) {
  const p = checked(given);
  setLang(p.language === "system" ? deviceLang() : p.language);
  const root = document.documentElement;
  if (p.theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", p.theme);
  root.style.setProperty("--read", FONTS[p.font].stack);
  root.style.setProperty("--read-size", `${p.size}px`);
  root.classList.toggle("no-red", !p.red);
}

/** The settings now, outside React. */
export const prefsNow = () => prefs;

export function setPrefs(patch: Partial<Prefs>) {
  const langWas = prefs.language;
  prefs = checked({ ...prefs, ...patch });
  save("prefs", prefs);
  applyPrefs();
  watchers.forEach((w) => w());
  // The reminders already scheduled are in the language they were scheduled in: again, in the new one.
  if (prefs.language !== langWas) syncReminders().catch(() => {});
}

export function usePrefs() {
  return useSyncExternalStore(
    (f) => {
      watchers.add(f);
      return () => watchers.delete(f);
    },
    () => prefs,
  );
}

function Seg<T extends string>({
  value,
  options,
  onPick,
  label,
}: {
  value: T;
  options: [T, string][];
  onPick: (v: T) => void;
  label: string;
}) {
  return (
    <span className="seg inline" role="radiogroup" aria-label={label}>
      {options.map(([v, l]) => (
        <button key={v} role="radio" aria-checked={value === v} aria-selected={value === v} onClick={() => onPick(v)}>
          {l}
        </button>
      ))}
    </span>
  );
}

export function Settings({ modules }: { modules: Module[] }) {
  const p = usePrefs();
  return (
    <>
      <p className="label">{t("Appearance")}</p>
      <div className="card flush">
        <div className="row">
          <span className="grow">{t("Theme")}</span>
          <Seg
            label={t("Theme")}
            value={p.theme}
            options={[
              ["system", t("System")],
              ["light", t("Light")],
              ["dark", t("Dark")],
            ]}
            onPick={(theme) => setPrefs({ theme })}
          />
        </div>
        <label className="row" style={{ flexWrap: "wrap" }}>
          <span className="grow">{t("Language")}</span>
          <select
            className="time"
            style={{ maxWidth: "60%" }}
            value={p.language}
            onChange={(e) => setPrefs({ language: e.target.value as Prefs["language"] })}
          >
            <option value="system">{t("Match {os}", { os: ANDROID ? "Android" : IPAD ? "iPadOS" : "iOS" })}</option>
            {LANGS.map((l) => (
              <option key={l.id} value={l.id}>
                {/* the endonym, so a lost user still finds their own language */}
                {bidiIsolate(`${l.label}${unchecked(l.id) ? ` · ${tIn(l.id, "not yet checked")}` : ""}`)}
              </option>
            ))}
          </select>
          {unchecked(p.language === "system" ? deviceLang() : p.language) && (
            <span style={{ display: "block", width: "100%", fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
              {t("This translation hasn't yet been read through by someone who speaks the language. Corrections are welcome on GitHub.")}
            </span>
          )}
        </label>
        <div className="row" style={{ flexWrap: "wrap", paddingTop: 10, paddingBottom: 10 }}>
          <span className="grow">{t("Reading font")}</span>
          <div className="chips" style={{ width: "100%", marginTop: 8 }}>
            {(Object.keys(FONTS) as Prefs["font"][]).map((f) => (
              <button
                key={f}
                className={`chip ${p.font === f ? "on" : ""}`}
                style={{ fontFamily: FONTS[f].stack }}
                onClick={() => setPrefs({ font: f })}
              >
                {FONTS[f].label}
              </button>
            ))}
          </div>
        </div>
        <div className="row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8, padding: "12px 14px" }}>
          <span>{t("Reading text size")}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="m" aria-hidden="true">
              A
            </span>
            <input
              type="range"
              min={READ_SIZE.min}
              max={READ_SIZE.max}
              step={1}
              value={p.size}
              aria-label={t("Reading text size")}
              onChange={(e) => setPrefs({ size: +e.target.value })}
              style={{ flex: 1 }}
            />
            <span aria-hidden="true" style={{ fontSize: 20, color: "var(--muted)" }}>
              A
            </span>
          </span>
          {/* An English verse, so left to right whatever the interface's language. */}
          <span
            dir="ltr"
            className={p.red ? "red" : undefined}
            style={{ fontFamily: "var(--read)", fontSize: "var(--read-size)", lineHeight: 1.5 }}
          >
            {READ_SAMPLE}
          </span>
        </div>
        <label className="row switch" style={{ justifyContent: "space-between" }}>
          <span className="grow">{t("Words of Jesus in red")}</span>
          <input type="checkbox" checked={p.red} onChange={(e) => setPrefs({ red: e.target.checked })} />
          <span className="knob" aria-hidden="true" />
        </label>
        <label className="row switch" style={{ justifyContent: "space-between" }}>
          <span className="grow">
            {t("Copying verses")}
            <span style={{ display: "block", fontSize: 13, color: "var(--muted)" }}>{t("Include verse numbers")}</span>
          </span>
          <input type="checkbox" checked={p.copyNumbers} onChange={(e) => setPrefs({ copyNumbers: e.target.checked })} />
          <span className="knob" aria-hidden="true" />
        </label>
      </div>

      <p className="label" style={{ marginTop: 18 }}>
        {t("Listening")}
      </p>
      <ListenSettings />

      <p className="label" style={{ marginTop: 18 }}>
        {t("Quiet time")}
      </p>
      <Reminder />

      <p className="label" style={{ marginTop: 18 }}>
        {t("Sync")}
      </p>
      <SyncSettings />

      <p className="label" style={{ marginTop: 18 }}>
        {t("About {name}", { name: "Two-edged Sword" })}
      </p>
      <About modules={modules.length} />
    </>
  );
}

/** The app and its version, the licence, how many modules are here, and the website, as the foot of the
 *  desktop's Settings has them. */
function About({ modules }: { modules: number }) {
  const [version, setVersion] = useState("");
  useEffect(() => {
    getVersion()
      .then(setVersion)
      .catch(() => {});
  }, []);
  return (
    <div className="card">
      <p style={{ margin: "0 0 6px", fontWeight: 600 }}>Two-edged Sword{version && ` ${version}`}</p>
      <p className="m" style={{ margin: "0 0 10px", lineHeight: 1.5 }}>
        {t(
          "Free software under the GNU General Public License, version 3 or later. Its Bibles, commentaries, dictionaries and books are in the public domain.",
        )}{" "}
        {deviceWord === "phone"
          ? pn(modules, "{n} module on this phone.", "{n} modules on this phone.")
          : pn(modules, "{n} module on this tablet.", "{n} modules on this tablet.")}
      </p>
      <button
        className="secondary"
        onClick={() =>
          invoke("plugin:tes-native|open_web", { url: WEBSITE, title: "Two-edged Sword", dark: false, black: isDark() }).catch(() => {})
        }
      >
        {t("Website")}
      </button>
    </div>
  );
}

function ListenSettings() {
  const pl = usePlayer();
  const [voice, setVoice] = useState<string | null>(() => saved("listenVoice", null));
  const [list, setList] = useState<Voice[] | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [readOn, setReadOn] = useState(continueEntry);
  const [chapterOn, setChapterOn] = useState(continueChapter);
  useEffect(() => {
    voices().then(setList);
    scene.then((sc) => sc.includes("voices") && setChoosing(true));
  }, []);
  const chosen = list?.find((v) => v.id === voice);
  const pick = (id: string | null) => {
    setVoice(id);
    save("listenVoice", id);
    if (!pl.on) sample(id);
  };
  return (
    <div className="card flush">
      <button className="row" onClick={() => setChoosing(true)}>
        <span className="grow">{t("Voice")}</span>
        <span className="m">{chosen ? chosen.name : t("Automatic")} ›</span>
      </button>
      <button className="row" onClick={player.faster}>
        <span className="grow">{t("Speed")}</span>
        <span className="m">{pl.speed}× ›</span>
      </button>
      <label className="row switch" style={{ justifyContent: "space-between" }}>
        <span className="grow">{t("Continue into the next chapter")}</span>
        <input
          type="checkbox"
          checked={chapterOn}
          onChange={(e) => {
            setChapterOn(e.target.checked);
            save("continueChapter", e.target.checked);
          }}
        />
        <span className="knob" aria-hidden="true" />
      </label>
      <label className="row switch" style={{ justifyContent: "space-between" }}>
        <span className="grow">{t("Continue into the next journal entry")}</span>
        <input
          type="checkbox"
          checked={readOn}
          onChange={(e) => {
            setReadOn(e.target.checked);
            save("continueEntry", e.target.checked);
          }}
        />
        <span className="knob" aria-hidden="true" />
      </label>
      {choosing && (
        <>
          <div className="scrim" onClick={() => setChoosing(false)} />
          <section className="sheet tall" aria-label={t("Choose a voice")}>
            <div className="grab" onClick={() => setChoosing(false)}>
              <span />
            </div>
            <div className="shead">
              <h2 style={{ flex: 1 }}>{t("Voice")}</h2>
              <button className="done" onClick={() => setChoosing(false)}>
                {t("Done")}
              </button>
            </div>
            <div className="sbody">
              <p className="m" style={{ marginTop: 0 }}>
                {t("Tap a voice to hear it.")}
              </p>
              <div className="list">
                <button className={`row ${voice === null ? "on" : ""}`} onClick={() => pick(null)}>
                  <span className="grow" style={{ display: "flex", flexDirection: "column", padding: "8px 0" }}>
                    <span>{t("Automatic")}</span>
                    <span className="m">
                      {deviceWord === "phone"
                        ? t("The best voice on this phone, in your own English where it has one")
                        : t("The best voice on this tablet, in your own English where it has one")}
                    </span>
                  </span>
                  {voice === null && <Icon name="check" size={18} />}
                </button>
                {list?.map((v) => (
                  <button key={v.id} className={`row ${voice === v.id ? "on" : ""}`} onClick={() => pick(v.id)}>
                    <span className="grow" style={{ display: "flex", flexDirection: "column", padding: "8px 0" }}>
                      <bdi>{v.name}</bdi>
                      <span className="m">
                        <bdi>{v.language}</bdi>
                        {v.quality === "premium" ? ` ${t("(Premium)")}` : v.quality === "enhanced" ? ` ${t("(Enhanced)")}` : ""}
                      </span>
                    </span>
                    {voice === v.id && <Icon name="check" size={18} />}
                  </button>
                ))}
              </div>
              <p className="m" style={{ marginTop: 14, lineHeight: 1.5 }}>
                {ANDROID
                  ? deviceWord === "phone"
                    ? t("More voices can be added in the phone's {place}. Once downloaded they show here.", { place: voicesAt() })
                    : t("More voices can be added in the tablet's {place}. Once downloaded they show here.", { place: voicesAt() })
                  : IPAD
                    ? t(
                        "More voices, and better ones (Enhanced and Premium), are free in the iPad's {place} › English. Once downloaded they show here.",
                        {
                          place: voicesAt(),
                        },
                      )
                    : t(
                        "More voices, and better ones (Enhanced and Premium), are free in the iPhone's {place} › English. Once downloaded they show here.",
                        {
                          place: voicesAt(),
                        },
                      )}
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
