#!/usr/bin/env python3
# Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
# SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.
"""Signs the release DMG with the Developer ID identity, has Apple notarise it, and staples the
ticket to the DMG and to the .app it was made from, so both open without a warning, offline too.
One submission covers both: the notary service issues a ticket for each signed item in the DMG.

    python3 tools/dmg/notarise.py        # after make_dmg.py; make dmg runs it

Needs APPLE_SIGNING_IDENTITY (a "Developer ID Application: …" identity) and NOTARY_PROFILE, a
notarytool keychain profile (xcrun notarytool store-credentials <profile> --apple-id … --team-id …),
both from signing.local. Without them it says so and does nothing, and the DMG ships unnotarised.
"""

import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
APP = ROOT / "src-tauri/target/release/bundle/macos/Two-edged Sword.app"
DMG = ROOT / "src-tauri/target/release/bundle/dmg/Two-edged-Sword.dmg"


def run(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def main():
    ident = os.environ.get("APPLE_SIGNING_IDENTITY", "")
    profile = os.environ.get("NOTARY_PROFILE", "")
    if not ident.startswith("Developer ID Application:") or not profile:
        print("note: no Developer ID identity or NOTARY_PROFILE in signing.local, so the DMG isn't notarised")
        return
    run("codesign", "--force", "--sign", ident, "--timestamp", str(DMG))
    print("notarising the DMG (usually a few minutes)…", flush=True)
    result = subprocess.run(
        ["xcrun", "notarytool", "submit", str(DMG), "--keychain-profile", profile, "--wait", "--output-format", "json"],
        capture_output=True,
        text=True,
    )
    try:
        sub = json.loads(result.stdout)
    except json.JSONDecodeError:
        sys.exit(f"notarise: notarytool failed:\n{result.stdout}{result.stderr}")
    if sub.get("status") != "Accepted":
        log = subprocess.run(
            ["xcrun", "notarytool", "log", sub.get("id", ""), "--keychain-profile", profile],
            capture_output=True,
            text=True,
        ).stdout
        sys.exit(f"notarise: {sub.get('status')}: {sub.get('message', '')}\n{log}")
    run("xcrun", "stapler", "staple", str(DMG))
    run("xcrun", "stapler", "staple", str(APP))
    run("spctl", "--assess", "--type", "open", "--context", "context:primary-signature", str(DMG))
    run("spctl", "--assess", "--type", "execute", str(APP))
    print(f"notarised and stapled {DMG.name} and {APP.name}")


if __name__ == "__main__":
    main()
