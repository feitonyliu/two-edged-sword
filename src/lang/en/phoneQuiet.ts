// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// English source strings the phone app (mobile/src/) adds (see docs/development.md › Translations).
// Strings the desktop already has are reused from its fragments, not repeated here.
import type { Dict } from "../../i18n.ts";

const phoneQuiet: Dict = {
  "A verse chosen by your computer's AI assistant to gather up the day. Once it has chosen today's and it has synced, it's shown here (and read aloud with audio); until then this step is left out.":
    "A verse chosen by your computer's AI assistant to gather up the day. Once it has chosen today's and it has synced, it's shown here (and read aloud with audio); until then this step is left out.",
  "Add a verse, like John 3:16": "Add a verse, like John 3:16",
  "Apple Music didn't start. Check it's installed and signed in.": "Apple Music didn't start. Check it's installed and signed in.",
  "Chosen on your computer": "Chosen on your computer",
  "Chosen on your computer, played in {app}": "Chosen on your computer, played in {app}",
  "Couldn't save the journal: {error}": "Couldn't save the journal: {error}",
  "Delete this entry": "Delete this entry",
  Edit: "Edit",
  "End Quiet time": "End Quiet time",
  Entry: "Entry",
  "Journal entries on {name}": "Journal entries on {name}",
  "Journal entry": "Journal entry",
  "Listen to this entry": "Listen to this entry",
  "Move {name}": "Move {name}",
  New: "New",
  "New entry on {name}": "New entry on {name}",
  "New tag #{tag}": "New tag #{tag}",
  "No entries yet. Tap the note button under a verse to write one, or New here. Entries from the journal on your computer come over when you sync.":
    "No entries yet. Tap the note button under a verse to write one, or New here. Entries from the journal on your computer come over when you sync.",
  "Nothing written yet.": "Nothing written yet.",
  "opens on its own": "opens on its own",
  "Opens Pray through, one point at a time. Left out while your prayer list is empty.":
    "Opens Pray through, one point at a time. Left out while your prayer list is empty.",
  "Or start from": "Or start from",
  "Parts of the day no Reading step has are read after the last one.": "Parts of the day no Reading step has are read after the last one.",
  "Plays on your computer": "Plays on your computer",
  "Show more": "Show more",
  "Songs chosen from your computer's Music library by its AI assistant. Once it has chosen today's and they've synced, they play here in {app}; until then this step is left out.":
    "Songs chosen from your computer's Music library by its AI assistant. Once it has chosen today's and they've synced, they play here in {app}; until then this step is left out.",
  "Songs chosen from your computer's Music library by its AI assistant. They play when you go through Quiet time on your computer; here this step is left out.":
    "Songs chosen from your computer's Music library by its AI assistant. They play when you go through Quiet time on your computer; here this step is left out.",
  "Starting in {app}…": "Starting in {app}…",
  Steps: "Steps",
  Tags: "Tags",
  "The journal couldn't be read, so a new one was started. The old file was kept as {file}.":
    "The journal couldn't be read, so a new one was started. The old file was kept as {file}.",
  "The journal couldn't be read: {error}": "The journal couldn't be read: {error}",
  "These songs couldn't be played here. Allow Two-edged Sword to use Apple Music in Settings, and check they're in your library or that you have Apple Music.":
    "These songs couldn't be played here. Allow Two-edged Sword to use Apple Music in Settings, and check they're in your library or that you have Apple Music.",
  "These songs weren't found in Apple Music.": "These songs weren't found in Apple Music.",
  "To start songs in Apple Music, Two-edged Sword needs notification access. It uses it only to start and follow the songs; it doesn't read your notifications.":
    "To start songs in Apple Music, Two-edged Sword needs notification access. It uses it only to start and follow the songs; it doesn't read your notifications.",
  "Turn on notification access…": "Turn on notification access…",
  "Worship and Closing verse are added on your computer: they need its Music library and AI assistant.":
    "Worship and Closing verse are added on your computer: they need its Music library and AI assistant.",
  "The newest {max} of {n} shown.": { one: "The newest {max} of {n} shown.", other: "The newest {max} of {n} shown." },
};

export default phoneQuiet;
