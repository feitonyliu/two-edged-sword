// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

// Every dictionary, imported statically: this is a local app, and the dictionaries are cheaper
// than a loading state. Each file is `Record<keyof typeof en, Entry>`, so tsc fails the build
// when one misses a key or invents one; tools/dictcheck.py also checks the {placeholders}.
// Languages not listed here show English. Regenerate with `python3 tools/dictcheck.py wire`.

import type { Dict, Lang } from "../i18n";

import af from "./af";
import am from "./am";
import ar from "./ar";
import be from "./be";
import bg from "./bg";
import bn from "./bn";
import cs from "./cs";
import da from "./da";
import de from "./de";
import el from "./el";
import es from "./es";
import et from "./et";
import fr from "./fr";
import gu from "./gu";
import he from "./he";
import hi from "./hi";
import hr from "./hr";
import ht from "./ht";
import hu from "./hu";
import hy from "./hy";
import id from "./id";
import is from "./is";
import it from "./it";
import ja from "./ja";
import ko from "./ko";
import la from "./la";
import ml from "./ml";
import nb from "./nb";
import nl from "./nl";
import pa from "./pa";
import pl from "./pl";
import ptBR from "./pt-BR";
import ro from "./ro";
import ru from "./ru";
import sk from "./sk";
import sl from "./sl";
import sq from "./sq";
import sr from "./sr";
import sv from "./sv";
import sw from "./sw";
import ta from "./ta";
import te from "./te";
import th from "./th";
import tl from "./tl";
import tr from "./tr";
import uk from "./uk";
import vi from "./vi";
import zhHans from "./zh-Hans";
import zhHant from "./zh-Hant";

export const DICTS: Partial<Record<Lang, Dict>> = {
  af: af,
  am: am,
  ar: ar,
  be: be,
  bg: bg,
  bn: bn,
  cs: cs,
  da: da,
  de: de,
  el: el,
  es: es,
  et: et,
  fr: fr,
  gu: gu,
  he: he,
  hi: hi,
  hr: hr,
  ht: ht,
  hu: hu,
  hy: hy,
  id: id,
  is: is,
  it: it,
  ja: ja,
  ko: ko,
  la: la,
  ml: ml,
  nb: nb,
  nl: nl,
  pa: pa,
  pl: pl,
  "pt-BR": ptBR,
  ro: ro,
  ru: ru,
  sk: sk,
  sl: sl,
  sq: sq,
  sr: sr,
  sv: sv,
  sw: sw,
  ta: ta,
  te: te,
  th: th,
  tl: tl,
  tr: tr,
  uk: uk,
  vi: vi,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
};
