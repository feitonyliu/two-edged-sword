# Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
# SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.
"""The faith words each language uses, and the published evidence for them (tools/faith-words/<lang>.json).

  faithwords.py check         every list is well formed and agrees with its dictionary (part of `make check`)
  faithwords.py show <lang>   print a language's words with their sources, to judge a proposed correction by

How a word is settled: docs/development.md › Translations › Faith words.
"""

import json
import re
import sys
from pathlib import Path

from dictcheck import LANG_DIR, load_en, parse_dict_body

WORDS = Path(__file__).resolve().parent / "faith-words"
CONFIDENCE = ("high", "medium", "low")


def text(value) -> str:
    """A dictionary entry as one string to search: a plural's forms together."""
    return "\n".join(value.values()) if isinstance(value, dict) else value


def check_file(path: Path, en: dict) -> list[str]:
    lang, errors = path.stem, []
    dictionary = LANG_DIR / f"{lang}.ts"
    if not dictionary.exists():
        return [f"{lang}: there's no src/lang/{lang}.ts"]
    have = {k: text(v) for k, v in parse_dict_body(dictionary.read_text(encoding="utf-8")).items()}
    seen = set()
    for w in json.loads(path.read_text(encoding="utf-8")):
        topic = w.get("topic", "?")
        where = f"{lang}: {topic}"
        if topic in seen:
            errors.append(f"{where}: listed twice")
        seen.add(topic)
        for field in ("topic", "term", "reason"):
            if not isinstance(w.get(field), str) or not w[field].strip():
                errors.append(f"{where}: no {field}")
        if w.get("confidence") not in CONFIDENCE:
            errors.append(f"{where}: confidence must be one of {', '.join(CONFIDENCE)}")
        sources = w.get("sources", [])
        if w.get("confidence") != "low" and not sources:
            errors.append(f"{where}: {w.get('confidence')} confidence needs a source")
        for s in sources:
            if not s.get("who") or not str(s.get("url", "")).startswith("http"):
                errors.append(f"{where}: a source needs who and url")
        # The strings that must hold the word as given (not inflected): usually its own label.
        for key in w.get("keys", []):
            if key not in en:
                errors.append(f"{where}: not an English string: {key}")
            elif w.get("term", "") not in have.get(key, ""):
                errors.append(f"{where}: the dictionary's “{key}” is “{have.get(key)}”, not “{w.get('term')}”")
        for a in w.get("avoid", []):
            if not a.get("word") or not a.get("why"):
                errors.append(f"{where}: a word to avoid needs word and why")
                continue
            errors += [f"{where}: “{a['word']}” ({a['why']}) is in “{k}”" for k, v in have.items() if a["word"] in v]
    return errors


def check_reminders() -> list[str]:
    """The Quiet time reminder is Rust's own copy (src-tauri/src/i18n.rs): it must say what the dictionary does."""
    rust = (LANG_DIR.parent.parent / "src-tauri/src/i18n.rs").read_text(encoding="utf-8")
    rows, errors = re.findall(r'\(\s*"([\w-]+)",\s*"(Quiet Time|Time for your Quiet Time\.)",\s*"([^"]*)"', rust), []
    for lang, key, said in rows:
        dictionary = LANG_DIR / f"{lang}.ts"
        if lang == "chr" or not dictionary.exists():
            continue
        want = parse_dict_body(dictionary.read_text(encoding="utf-8"))[key]
        if said.lower() != want.lower():
            errors.append(f"{lang}: i18n.rs has “{said}” for “{key}”, the dictionary “{want}”")
    return errors if rows else ["i18n.rs: the Quiet time reminders weren't found"]


def cmd_check() -> int:
    en, files = load_en(), sorted(WORDS.glob("*.json"))
    errors = [e for f in files for e in check_file(f, en)]
    errors += check_reminders()
    print("\n".join(errors) if errors else f"faithwords: {len(files)} languages ok")
    return 1 if errors else 0


def cmd_show(lang: str) -> int:
    path = WORDS / f"{lang}.json"
    if not path.exists():
        print(f"No faith words are listed for {lang} yet.")
        return 1
    for w in json.loads(path.read_text(encoding="utf-8")):
        print(f"\n{w['topic']}: {w['term']}  ({w['confidence']})\n  {w['reason']}")
        for a in w.get("avoid", []):
            print(f"  not {a['word']}: {a['why']}")
        for s in w.get("sources", []):
            quote = f" “{s['quote']}”" if s.get("quote") else ""
            print(f"  - {s['who']}{quote} {s['url']}")
    return 0


def main() -> int:
    if sys.argv[1:] == ["check"]:
        return cmd_check()
    if len(sys.argv) == 3 and sys.argv[1] == "show":
        return cmd_show(sys.argv[2])
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
