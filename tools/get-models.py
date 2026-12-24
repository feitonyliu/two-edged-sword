#!/usr/bin/env python3
# Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
# SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.
"""Download the app's natural voices and install them where the app looks for them.

Settings › Listening downloads these in the app; this does the same from the command line — for a
machine you'd rather set up in one go, or to fetch the voices once and copy them across.

  get-models.py --list                 the three voice packs, their sizes and where they go
  get-models.py --all                  download and install all three
  get-models.py --model hebrew         one of them (substring, so --model greek works too)
  get-models.py --dest FOLDER          install into another folder (default: the app's neural/)

The models, their files and their hashes are read from src-tauri/src/neural.rs, so this fetches
exactly what the app would: every file comes from its pinned source (sherpa-onnx's releases, the
models' Hugging Face repositories, the app's voice-models release) and is checked against its
SHA-256 before it goes in place. Each pack is built in a <id>.new folder and swapped into place
only once every part is there and checked, so an interrupted run never leaves the app seeing a
half-installed voice; run it again and it resumes where it stopped. Files already installed with
the right hash are left alone (--force redownloads). The app picks a voice up the next time
Settings › Listening opens.
"""

import argparse
import hashlib
import os
import re
import shutil
import sys
import tarfile
import urllib.error
import urllib.request

UA = {"User-Agent": "TwoEdgedSword/1.0 (voice installer)"}
NEURAL_RS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src-tauri", "src", "neural.rs")


def models(path=NEURAL_RS):
    """The downloadable models as src-tauri/src/neural.rs lists them: id, name, the file whose
    presence means the model is installed, and its parts (url, sha256, size, dest)."""
    with open(path, encoding="utf-8") as f:
        src = f.read()
    consts = {}
    for m in re.finditer(r"const (\w+): &\[Part\] = &\[(.*?)\];", src, re.S):
        consts[m.group(1)] = [
            (
                re.search(r'url: "([^"]*)"', p).group(1),
                re.search(r'sha256: "([^"]*)"', p).group(1),
                int(re.search(r"size: (\d+)", p).group(1)),
                re.search(r'dest: "([^"]*)"', p).group(1),
            )
            for p in re.findall(r"Part \{.*?\}", m.group(2), re.S)
        ]
    out = []
    block = re.search(r"const MODELS: &\[Model\] = &\[(.*?)\n\];", src, re.S)
    for m in re.finditer(r"Model \{(.*?)\n    \},", block.group(1), re.S):
        f = m.group(1)
        word = lambda key, f=f: re.search(key + r': "([^"]*)"', f).group(1)
        out.append((word("id"), word("name"), word("model_file"), consts[re.search(r"parts: (\w+)", f).group(1)]))
    return out


def neural_root():
    """The app's neural folder: model_dir in src-tauri/src/neural.rs is Tauri's app data dir,
    which is named after the bundle identifier, plus neural."""
    if os.name == "nt":
        return os.path.join(os.environ.get("APPDATA") or "", "com.wayned.two-edged-sword", "neural")
    if sys.platform == "darwin":
        return os.path.expanduser("~/Library/Application Support/com.wayned.two-edged-sword/neural")
    base = os.environ.get("XDG_DATA_HOME") or os.path.expanduser("~/.local/share")
    return os.path.join(base, "com.wayned.two-edged-sword", "neural")


def digest(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


_DIGESTS = {}


def digest_cached(path):
    """digest() again for the same unchanged file without hashing it twice."""
    st = os.stat(path)
    key = (path, st.st_mtime_ns, st.st_size)
    if key not in _DIGESTS:
        _DIGESTS[key] = digest(path)
    return _DIGESTS[key]


def fetch(url, part, label):
    """Download url to the half file `part`, resuming it if it already holds the start.

    Returns once the whole file is on disk; leaves the half file in place if not, so the next
    run continues from here."""
    for attempt in (1, 2):
        have = os.path.getsize(part) if os.path.exists(part) else 0
        req = urllib.request.Request(url, headers=dict(UA))
        if have:
            req.add_header("Range", f"bytes={have}-")
        try:
            r = urllib.request.urlopen(req, timeout=30)
        except urllib.error.HTTPError as e:
            if e.code == 404:
                sys.exit(f"{label}: that download has moved or gone; check the URL in neural.rs")
            if e.code == 416 and have:
                # The half file is as long as or longer than the real file: one the server
                # doesn't recognise (an older release, say). Start over, as neural.rs does.
                os.remove(part)
                if attempt == 1:
                    continue
                sys.exit(f"{label}: the half file keeps not matching the server; delete it and rerun")
            raise
        with r:
            # A server that ignored the Range header answers 200 with the whole file: start over.
            if have and r.status != 206:
                have = 0
            total = have + int(r.headers.get("Content-Length") or 0)
            with open(part, "ab" if have else "wb") as out:
                got, mark = have, have // (1 << 22)
                while chunk := r.read(1 << 16):
                    out.write(chunk)
                    got += len(chunk)
                    if got // (1 << 22) != mark:  # a line about every 4 MB
                        mark = got // (1 << 22)
                        pct = f"{got * 100 // total}%" if total else "?"
                        sys.stderr.write(
                            f"\r  {label}: {got / (1 << 20):7.0f}"
                            + (f" of {total / (1 << 20):.0f}" if total else "")
                            + f" MB  {pct:>4}"
                        )
                        sys.stderr.flush()
                sys.stderr.write("\n")
            if total and got < total:
                sys.exit(f"{label}: the connection stopped at {got // (1 << 20)} MB; run it again to resume")
        return


def unpack(part, home):
    """Unpack the archive into `home`: its one top folder's contents go straight into it."""
    tmp = home + ".unpack"
    shutil.rmtree(tmp, ignore_errors=True)
    with tarfile.open(part, "r:bz2") as ar:
        try:
            ar.extractall(tmp, filter="data")  # Python 3.12+; older has no filter=
        except TypeError:
            ar.extractall(tmp)
    names = os.listdir(tmp)
    top = os.path.join(tmp, names[0]) if len(names) == 1 and os.path.isdir(os.path.join(tmp, names[0])) else tmp
    os.makedirs(home, exist_ok=True)
    for name in os.listdir(top):
        shutil.move(os.path.join(top, name), os.path.join(home, name))
    shutil.rmtree(tmp, ignore_errors=True)


def complete(home, model_file, parts):
    """True when every part already sits in `home` with the right hash (the archive counts by
    the model file it unpacks, as the app does)."""
    for _, sha, _, dest in parts:
        if dest:
            t = os.path.join(home, dest)
            if not (os.path.isfile(t) and digest_cached(t) == sha):
                return False
        elif not os.path.isfile(os.path.join(home, model_file)):
            return False
    return True


def install(model, root, force):
    """One model: every part downloaded, hashed and placed in a staging folder, which is
    swapped in whole — the app only ever sees a complete voice or the old one."""
    mid, name, model_file, parts = model
    home = os.path.join(root, mid)
    stage = os.path.join(root, mid + ".new")
    total = sum(p[2] for p in parts)
    if not force and complete(home, model_file, parts):
        print(f"{name} — already installed in {home}")
        return
    print(f"{name} — {total / 1e6:.0f} MB into {home}")
    # Start clean to redownload everything (the working voice stays until the swap), and for an
    # archive: the app unpacks into this folder too, so what is there may be half an unpacking.
    if os.path.isdir(stage) and (force or any(not dest for *_, dest in parts)):
        shutil.rmtree(stage)
    os.makedirs(stage, exist_ok=True)
    for url, sha, _, dest in parts:
        label = dest or os.path.basename(url)
        if dest:
            target = os.path.join(stage, dest)
            if os.path.isfile(target) and digest_cached(target) == sha:
                continue  # in the staging folder from an earlier, interrupted run
            os.makedirs(os.path.dirname(target), exist_ok=True)
            old = os.path.join(home, dest)
            if not force and os.path.isfile(old) and digest_cached(old) == sha:
                try:  # already installed and right: carry it over without redownloading
                    os.link(old, target)
                except OSError:
                    shutil.copy2(old, target)
                continue
            part = target + ".part"
            fetch(url, part, label)
            if digest(part) != sha:
                os.remove(part)
                sys.exit(f"{label}: the download does not match the SHA-256 in neural.rs; the source may have moved")
            os.replace(part, target)
        else:
            part = os.path.join(root, f"{mid}.tar.bz2.part")
            fetch(url, part, label)
            if digest(part) != sha:
                os.remove(part)
                sys.exit(f"{label}: the download does not match the SHA-256 in neural.rs; the source may have moved")
            unpack(part, stage)
            os.remove(part)
    if not os.path.isfile(os.path.join(stage, model_file)):
        sys.exit(f"{name}: the download did not contain the model; check the URLs in neural.rs")
    shutil.rmtree(home, ignore_errors=True)
    os.replace(stage, home)
    print(f"  installed in {home}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--list", action="store_true", help="print the voice packs and where they go")
    ap.add_argument("--all", action="store_true", help="install every voice pack")
    ap.add_argument("--model", action="append", default=[], help="id or name to install, substring; repeatable")
    ap.add_argument("--dest", default=neural_root(), help="folder to install into (default: the app's neural/)")
    ap.add_argument("--force", action="store_true", help="redownload files that are already installed")
    args = ap.parse_args()

    every = models()
    if args.list or not (args.all or args.model):
        print(f"Voice packs, installed under {args.dest}:\n")
        for mid, name, model_file, parts in every:
            here = "installed" if os.path.isfile(os.path.join(args.dest, mid, model_file)) else "not installed"
            print(f"  {mid:<12} {sum(p[2] for p in parts) / 1e6:>4.0f} MB  {here:<14} {name}")
        if not (args.all or args.model):
            print("\n--all to install them, or --model <id> for one.")
        return
    chosen = [
        m for m in every if args.all or any(w.lower() in m[0].lower() or w.lower() in m[1].lower() for w in args.model)
    ]
    if not chosen:
        sys.exit(f"no voice pack matches {', '.join(args.model)}; --list shows the three")
    for m in chosen:
        install(m, args.dest, args.force)


if __name__ == "__main__":
    main()
