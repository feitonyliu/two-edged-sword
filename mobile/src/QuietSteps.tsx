// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// Quiet time's steps on the phone, as on the desktop's plan page (src/QuietSteps.tsx): the plan's steps in
// order (synced with the plan). Edit shows each row's bin and handle, to remove a step or drag it
// elsewhere; tapping a step opens its settings. Worship and the closing verse can't be added here (they
// need the computer's Music library and AI assistant): ones set on the computer show, and can be moved or
// removed. Once the computer has chosen the day's songs and verse and they've synced, the phone plays
// and shows them (QuietSession.tsx); until then it leaves those steps out. How a step is named, noted,
// timed, added and moved is the desktop's (plans.ts).

import { invoke } from "@tauri-apps/api/core";
import { useRef, useState } from "react";
import { parseRef } from "../../src/bible";
import { bidiIsolate, pn, t } from "../../src/i18n";
import { prayingNow } from "../../src/prayer";
import type { Module } from "./api";
import { Icon, type IconName } from "./icons";
import {
  fillDate,
  moveStep,
  newStep,
  newWebsite,
  partLabel,
  Plan,
  PlanStep,
  planSteps,
  psalmLabel,
  refPart,
  STEP_KINDS,
  QUIET_PRESETS,
  StepKind,
  stepMinutes,
  stepNote as sharedNote,
  type StepNames,
  today,
  todayFor,
  totalMinutes,
  webAddress,
  WEB_DATE_HINT,
  withStepAdded,
  withSteps,
  WORDS,
} from "./plansShared";
import { HL_DOT } from "../../src/marks";
import { plansStore } from "./plansStore";
import { usePrayer } from "./prayerStore";
import { useOnline, webStore } from "./webStore";
import { ANDROID, IOS, MUSIC_APP } from "./worshipStore";

/** Each kind of step: its name, what it's for and colour as the desktop has them (plans.ts STEP_KINDS),
 *  with the phone's icon for it, and whether it's chosen on the computer. */
const ICONS: Record<StepKind, IconName> = {
  prayer: "prayer",
  worship: "music",
  reading: "book",
  devotional: "paragraph",
  closing: "quote",
  passage: "bookmark",
  still: "clock",
};
const ON_MAC: StepKind[] = ["worship", "closing"];
const KINDS = Object.fromEntries(
  (Object.keys(STEP_KINDS) as StepKind[]).map((k) => [
    k,
    { ...STEP_KINDS[k], icon: ICONS[k], colour: HL_DOT[STEP_KINDS[k].colour], mac: ON_MAC.includes(k) },
  ]),
) as Record<StepKind, { name: string; blurb: string; icon: IconName; colour: string; mac: boolean }>;
const ADDABLE: StepKind[] = ["prayer", "reading", "devotional", "passage", "still"];

/** A step's name in the list: plans.ts's, in the interface's language (as the desktop's src/QuietSteps.tsx names it). */
function stepName(x: PlanStep, n: StepNames): string {
  if (x.kind === "reading") return x.part === undefined ? t("Today's reading") : (n.parts[x.part] ?? t("Reading {n}", { n: x.part + 1 }));
  if (x.kind === "devotional") return n.devotional(x.devotional);
  if (x.kind === "worship" && x.style === "praise") return t("Praise");
  return t(STEP_KINDS[x.kind].name);
}

/** The line under a step's name, for the steps it's the same for everywhere: plans.ts's, in the interface's language. */
function stepNote(x: PlanStep, n: StepNames & { points: number; noReading: boolean }): string {
  if ((x.kind === "worship" || x.kind === "closing") && n.noReading) return t("Needs a Reading step to choose from");
  if (x.kind === "prayer")
    return n.points ? pn(n.points, "Pray through {n} point", "Pray through {n} points") : t("Your prayer list is empty");
  if (x.kind === "reading")
    return x.part === undefined ? n.parts.join(" · ") || t("Today's chapters") : t("Today's reading {n}", { n: x.part + 1 });
  if (x.kind === "still") return pn(x.minutes, "{n} minute of quiet", "{n} minutes of quiet");
  return sharedNote(x, n);
}

const StepIcon = ({ kind }: { kind: StepKind }) => (
  <span className="qs-ico" style={{ background: KINDS[kind].colour }}>
    <Icon name={KINDS[kind].icon} size={18} />
  </span>
);

export function StepsList({ plan, modules }: { plan: Plan; modules: Module[] }) {
  const steps = planSteps(plan);
  const online = useOnline();
  const prayer = usePrayer();
  const parts = todayFor(plan).parts.map((x) => psalmLabel(partLabel(x)));
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState<string | "add" | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const set = (xs: PlanStep[]) => {
    const now = plansStore.get().find((p) => p.id === plan.id) ?? plan;
    plansStore.update(withSteps(now, xs));
  };
  const points = prayingNow(prayer).length;
  // A devotional's own name, isolated so it keeps its own direction inside the interface's sentences.
  const devTitle = (id: string) => online.find((o) => o.id === id)?.title ?? modules.find((m) => m.id === id)?.title;
  const devName = (id: string) => {
    const n = devTitle(id);
    return n ? bidiIsolate(n) : t("Devotional");
  };
  // Named, and noted where it's the same, as the desktop does (plans.ts).
  const names = { devotional: devName, parts };
  const name = (x: PlanStep) => stepName(x, names);
  const noReading = !steps.some((x) => x.kind === "reading");
  const note = (x: PlanStep) => {
    // The same as the desktop's (plans.ts), but for where the songs and the verse come from.
    const shared = stepNote(x, { ...names, points, noReading });
    if (shared) return shared;
    if (x.kind === "worship")
      return IOS || ANDROID ? t("Chosen on your computer, played in {app}", { app: MUSIC_APP }) : t("Plays on your computer");
    return x.kind === "closing" ? t("Chosen on your computer") : "";
  };
  const total = totalMinutes(steps, parts.length);
  const move = (id: string, to: number) => {
    const xs = moveStep(planSteps(plansStore.get().find((p) => p.id === plan.id) ?? plan), id, to);
    if (xs) set(xs);
  };
  // Dragged by the handle: rows swap as the finger passes their middles.
  const startDrag = (e: React.PointerEvent, id: string) => {
    e.preventDefault();
    setDragging(id);
    const onMove = (ev: PointerEvent) => {
      const rows = [...(list.current?.querySelectorAll<HTMLElement>("[data-step]") ?? [])];
      const from = rows.findIndex((r) => r.dataset.step === id);
      let to = rows.findIndex((r) => {
        const b = r.getBoundingClientRect();
        return ev.clientY < b.top + b.height / 2;
      });
      if (to < 0) to = rows.length - 1;
      else if (to > from) to -= 1;
      if (to !== from) move(id, to);
    };
    const onUp = () => {
      setDragging(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };
  const add = (kind: StepKind) => {
    const fresh = newStep(kind, modules.find((m) => m.kind === "devotional")?.id ?? online[0].id);
    // At the end: no step is chosen here, as one is in the desktop's list.
    set(withStepAdded(steps, fresh));
    setOpen(kind === "prayer" || kind === "reading" ? null : fresh.id);
  };
  const chosen = steps.find((x) => x.id === open);

  return (
    <>
      <p className="label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18 }}>
        <span>{t("Steps")}</span>
        <button className="linkbtn" onClick={() => setEditing(!editing)}>
          {editing ? t("Done") : t("Edit")}
        </button>
      </p>
      <ol
        ref={list}
        className={`qsteps card flush ${editing ? "editing" : ""} ${dragging ? "dragging" : ""}`}
        aria-label={t("Quiet time's steps")}
      >
        {steps.map((x) => (
          <li
            key={x.id}
            data-step={x.id}
            className={`qstep ${x.id === dragging ? "drag" : ""} ${KINDS[x.kind].mac && !(x.kind === "worship" && (IOS || ANDROID)) && x.kind !== "closing" ? "mac" : ""}`}
          >
            {editing && (
              <button
                className="qstep-del"
                aria-label={t("Remove {name}", { name: name(x) })}
                disabled={steps.length === 1}
                onClick={() => set(steps.filter((y) => y.id !== x.id))}
              >
                <Icon name="trash" size={18} />
              </button>
            )}
            <button className="qstep-main" disabled={editing} onClick={() => setOpen(x.id)}>
              <StepIcon kind={x.kind} />
              <span className="qstep-text">
                <b>{name(x)}</b>
                <span className={(x.kind === "worship" || x.kind === "closing") && noReading ? "warn" : ""}>{note(x)}</span>
              </span>
              <span className="m qstep-min">{t("{n} min", { n: stepMinutes(x, parts.length) })}</span>
              {!editing && <span className="m">›</span>}
            </button>
            {editing && (
              <span
                className="qstep-grip"
                role="button"
                aria-label={t("Move {name}", { name: name(x) })}
                onPointerDown={(e) => startDrag(e, x.id)}
              >
                <Icon name="grip" size={22} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <button className="qsteps-add" onClick={() => setOpen("add")}>
        <Icon name="plus" size={18} />
        {t("Add a step")}
      </button>
      {/* Under the steps' minutes: about how long the whole of Quiet time takes. */}
      <p className="m qsteps-total">
        {t("Total time")} <b>{t("about {n} min", { n: total })}</b>
      </p>

      {open && (
        <>
          <div className="scrim" onClick={() => setOpen(null)} />
          <section className="sheet qsheet" aria-label={open === "add" ? t("Add a step") : chosen ? name(chosen) : ""}>
            {open === "add" ? (
              <>
                <div className="qsheet-head">
                  <h2>{t("Add a step")}</h2>
                  <button className="linkbtn" onClick={() => setOpen(null)}>
                    {t("Cancel")}
                  </button>
                </div>
                {ADDABLE.map((k) => (
                  <button key={k} className="qsheet-kind" onClick={() => add(k)}>
                    <StepIcon kind={k} />
                    <span className="qstep-text">
                      <b>{t(KINDS[k].name)}</b>
                      <span>{t(KINDS[k].blurb)}</span>
                    </span>
                  </button>
                ))}
                <p className="m" style={{ margin: "4px 4px 0" }}>
                  {t("Worship and Closing verse are added on your computer: they need its Music library and AI assistant.")}
                </p>
                {/* The desktop's ready-made orders (plans.ts), in place of the steps there are. */}
                <p className="label" style={{ margin: "14px 4px 6px" }}>
                  {t("Or start from")}
                </p>
                {QUIET_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    className="qsheet-kind"
                    onClick={() => {
                      set(p.steps());
                      setOpen(null);
                    }}
                  >
                    <span className="qstep-text">
                      <b>{t(p.name)}</b>
                      <span>
                        {p
                          .steps()
                          .map((x) => t(KINDS[x.kind].name))
                          .join(" · ")}
                      </span>
                    </span>
                  </button>
                ))}
              </>
            ) : chosen ? (
              <>
                <div className="qsheet-head">
                  <StepIcon kind={chosen.kind} />
                  <h2>{name(chosen)}</h2>
                  <button className="linkbtn" onClick={() => setOpen(null)}>
                    {t("Done")}
                  </button>
                </div>
                <StepSettings
                  step={chosen}
                  noReading={noReading}
                  parts={parts}
                  modules={modules}
                  onChange={(y) => set(steps.map((z) => (z.id === y.id ? y : z)))}
                />
                <button
                  className="secondary danger"
                  disabled={steps.length === 1}
                  onClick={() => {
                    set(steps.filter((y) => y.id !== chosen.id));
                    setOpen(null);
                  }}
                >
                  <Icon name="trash" size={18} />
                  {t("Remove this step")}
                </button>
              </>
            ) : null}
          </section>
        </>
      )}
    </>
  );
}

function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="seg wrapseg" role="tablist">
      {options.map(([v, l]) => (
        <button key={String(v)} role="tab" aria-selected={v === value} onClick={() => onChange(v)}>
          {l}
        </button>
      ))}
    </div>
  );
}

function StepSettings({
  step,
  noReading,
  parts,
  modules,
  onChange,
}: {
  step: PlanStep;
  noReading: boolean;
  parts: string[];
  modules: Module[];
  onChange: (x: PlanStep) => void;
}) {
  if (step.kind === "worship" || step.kind === "closing")
    return (
      <>
        <p className="m qsheet-note">
          {step.kind === "worship"
            ? IOS || ANDROID
              ? t(
                  "Songs chosen from your computer's Music library by its AI assistant. Once it has chosen today's and they've synced, they play here in {app}; until then this step is left out.",
                  { app: MUSIC_APP },
                )
              : t(
                  "Songs chosen from your computer's Music library by its AI assistant. They play when you go through Quiet time on your computer; here this step is left out.",
                )
            : t(
                "A verse chosen by your computer's AI assistant to gather up the day. Once it has chosen today's and it has synced, it's shown here (and read aloud with audio); until then this step is left out.",
              )}
        </p>
        {noReading && <p className="m qsheet-note warn">{t("Add a Reading step: this one chooses from the day's reading.")}</p>}
      </>
    );
  if (step.kind === "prayer")
    return <p className="m qsheet-note">{t("Opens Pray through, one point at a time. Left out while your prayer list is empty.")}</p>;
  if (step.kind === "reading")
    return (
      <div className="qsheet-field">
        <span>{t("Read")}</span>
        <Seg
          value={step.part ?? -1}
          options={[[-1, t("All of today's")] as [number, string], ...parts.map((p, i) => [i, p] as [number, string])]}
          onChange={(n) => onChange(n < 0 ? { id: step.id, kind: "reading" } : { ...step, part: n })}
        />
        <p className="m">{t("Parts of the day no Reading step has are read after the last one.")}</p>
      </div>
    );
  if (step.kind === "still")
    return (
      <div className="qsheet-field">
        <span>{t("Length")}</span>
        <Seg
          value={step.minutes}
          options={[1, 2, 3, 5, 10].map((n) => [n, t("{n} min", { n })] as [number, string])}
          onChange={(n) => onChange({ ...step, minutes: n })}
        />
      </div>
    );
  if (step.kind === "passage") return <PassageChoice step={step} onChange={onChange} />;
  return <DevotionalChoice step={step} modules={modules} onChange={onChange} />;
}

function PassageChoice({ step, onChange }: { step: Extract<PlanStep, { kind: "passage" }>; onChange: (x: PlanStep) => void }) {
  const [text, setText] = useState("");
  const ref = parseRef(text);
  return (
    <form
      className="qsheet-field"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ref) return;
        onChange({ ...step, passage: refPart(ref) });
        setText("");
      }}
    >
      <span>{t("Passage")}</span>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          className="field"
          style={{ flex: 1, minWidth: 0 }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={psalmLabel(partLabel(step.passage))}
          aria-label={t("Passage")}
        />
        <button className="primary" type="submit" disabled={!ref} style={{ flex: "none" }}>
          {t("Change")}
        </button>
      </div>
      {text && !ref && <p className="m">{t("Not a passage: try Proverbs 3:5-6 or Psalm 23.")}</p>}
    </form>
  );
}

/** Which devotional a Devotional step reads: one in the phone's library, or online (the user's own sites too). */
function DevotionalChoice({
  step,
  modules,
  onChange,
}: {
  step: Extract<PlanStep, { kind: "devotional" }>;
  modules: Module[];
  onChange: (x: PlanStep) => void;
}) {
  const local = modules.filter((m) => m.kind === "devotional");
  const online = useOnline();
  const pick = (id: string) => onChange({ ...step, devotional: id });
  const Opt = ({ id, title, own, note }: { id: string; title: string; own?: boolean; note?: string }) => (
    <div className="qsheet-opt">
      <label>
        <input type="radio" name={`dev-${step.id}`} checked={step.devotional === id} onChange={() => pick(id)} />
        <span>
          <bdi>{title}</bdi>
          {note && <span className="m"> · {note}</span>}
        </span>
      </label>
      {own && (
        <button
          className="ibtn"
          aria-label={t("Remove {name}", { name: title })}
          onClick={() => webStore.setSites((s) => s.filter((w) => w.id !== id))}
        >
          <Icon name="close" size={18} />
        </button>
      )}
    </div>
  );
  return (
    <div className="qsheet-field">
      {local.length > 0 && <span>{t("In your library")}</span>}
      {local.map((m) => (
        <Opt key={m.id} id={m.id} title={m.title} />
      ))}
      <span style={{ marginTop: 8 }}>{t("Online")}</span>
      {online.map((o) => (
        <Opt key={o.id} id={o.id} title={o.title} own={o.own} note={o.window ? t(WORDS.ownView) : undefined} />
      ))}
      <AddWebsite onAdd={(id) => pick(id)} />
    </div>
  );
}

/** A devotional website of the user's own, by name and address; checked as it's added, as on the
 *  desktop: a site that won't be shown inside the app opens in a view of its own. Synced with the computer. */
function AddWebsite({ onAdd }: { onAdd: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (!open)
    return (
      <button className="secondary" style={{ marginTop: 8 }} onClick={() => setOpen(true)}>
        <Icon name="plus" size={18} />
        {t("Add a website…")}
      </button>
    );
  const add = async () => {
    if (!title.trim() || !url.trim()) return;
    // The address rules are the desktop's (plans.ts).
    const { address, error } = webAddress(url);
    if (error) return setErr(t(error));
    setBusy(true);
    setErr(null);
    try {
      const frameable = await invoke<boolean>("web_frameable", { url: fillDate(address, today()) });
      const site = newWebsite(title, address, frameable);
      webStore.setSites((s) => [...s, site]);
      onAdd(site.id);
      setOpen(false);
      setTitle("");
      setUrl("");
    } catch (e) {
      setErr(String(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <form
      className="qsheet-field"
      style={{ marginTop: 8 }}
      onSubmit={(e) => {
        e.preventDefault();
        add();
      }}
    >
      <input
        className="field"
        dir={title ? "auto" : undefined}
        placeholder={t("Name")}
        aria-label={t("Name")}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="field"
        dir="ltr"
        placeholder="https://…"
        aria-label={t("Address")}
        inputMode="url"
        autoCapitalize="off"
        autoCorrect="off"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <p className="m">{t(WEB_DATE_HINT)}</p>
      {err && (
        <p className="m" style={{ color: "var(--red)" }}>
          {err}
        </p>
      )}
      <div style={{ display: "flex", gap: 8 }}>
        <button className="secondary" type="button" onClick={() => setOpen(false)}>
          {t("Cancel")}
        </button>
        <button className="primary" type="submit" disabled={busy || !title.trim() || !url.trim()}>
          {busy ? t("Checking…") : t("Add")}
        </button>
      </div>
    </form>
  );
}
