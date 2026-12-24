<!-- source: ask.md 3b954779c694 -->

# Kérdezés

A Kérdezés arra válaszol, amit éppen néz: egy igeszakaszra, egy szóra, keresési találatokra, egy naplóbejegyzésre vagy egy könyvre. A saját kommentárjaiból, lexikonjaiból és szótáraiból válaszol, és megnevezi a forrásait. A történelmi keresztény hit pünkösdi értelmezése alapján válaszol, és más nézeteket is tisztességesen ismertet.

- A csevegések a számítógépén maradnak: bármelyik Kérdezés panelen a **Legutóbbiak** alatt találja őket. Ha megnyit egyet, oda jut vissza, ahol elkezdődött.
- A válasz alatti **Hozzáadás a naplóhoz** új naplóbejegyzésként menti a választ.
- Minden válasz után a kérdésmező szürkével javasol egy következő kérdést; a → vagy a Tab beírja. Ezt a Beállítások › AI-asszisztens › **Következő kérdés javaslása** alatt kapcsolhatja ki.
- A Kérdezés ezt az útmutatót is ismeri, így megkérdezheti, hogyan csinálhat meg valamit az alkalmazásban („hogyan rejthetem el a kiemeléseimet?”).

<!-- github -->
**Tartalom:** [Claude Code, Codex, Antigravity vagy Copilot](#claude-code-codex-antigravity-or-copilot) · [Válaszok a könyvtárából](#answers-from-your-library) · [Mi kerül elküldésre](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity vagy Copilot

A Kérdezés egy olyan AI-eszközt futtat, amely már telepítve van és be van jelentkezve ezen a számítógépen, így a saját fiókját használja:

- **Claude Code**: Claude Opus, Sonnet és Haiku, mindegyikből a legújabb (egy új Sonnet alkalmazásfrissítés nélkül is megjelenik).
- **Codex**: azok a modellek, amelyeket a Codex-fiókja kínál.
- **Antigravity**: azok a modellek, amelyeket a Google-fiókja kínál, például a Gemini.
- **GitHub Copilot**: amelyik modellt az előfizetése engedi.

Válasszon modellt bármelyik Kérdezés panel menüjéből; ez lesz az alapértelmezett. A Beállítások › AI-asszisztens mutatja, mely eszközöket találta meg.

**Ha nincs telepítve eszköz, a Kérdezés rejtve marad.** Telepítsen egyet, és jelentkezzen be<!-- mac --> (a Codexet vagy az Antigravityt futtassa egyszer a Terminálban)<!-- /mac -->, majd nyissa meg a Beállításokat, és megjelenik a Kérdezés.

<!-- windows -->
Windowson minden eszközt abba a Windows-fiókba telepítsen, amelyben az alkalmazást használja: egy eszköz és a bejelentkezése egyetlen fiókhoz tartozik.

| Eszköz | Telepítés |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` a PowerShellben |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` a PowerShellben |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Ezután jelentkezzen be: `claude`, `agy`, `codex login` vagy `copilot` (írja be: `/login`). Előfordulhat, hogy a telepítés előtt megnyitott terminál nem találja az eszközt: jelentkezzen ki a Windowsból, majd újra be.
<!-- /windows -->

## Válaszok a könyvtárából

Egy igeszakaszra vonatkozó kérdésnél az alkalmazás átadja az asszisztensnek a könyvtárában található anyagot: a kommentárokat, az igeszakaszt minden Bibliában, a lexikonszócikkeket, a szótárakat, a KJV-től való eltéréseket, valamint azokat a kézikönyveket, amelyek az igéket idézik.

- Az asszisztens dönti el, mire van szüksége. Egy gyors kérdésre azonnal válaszol; a „miben térnek el a kommentátorok?” kérdésre elolvassa és összehasonlítja őket.
- Utasítást kap, hogy minden állításnál nevezze meg a forrást, és mondja meg, ha a könyvtárában nincs semmi a témáról.
- A **Naplóm belevétele** (Beállítások › AI-asszisztens, kezdetben kikapcsolva) hozzáadja az igeszakaszról írt bejegyzéseit.
- Kapcsolja ki a **Könyvtáram átkutatása** lehetőséget (Beállítások › AI-asszisztens), ha csak az igeszakasz szövegét szeretné átadni.

A könyvek és elmélkedések ugyanígy működnek: az asszisztens az egész könyvben kereshet.

## Mi kerül elküldésre

Az első kérdéssel együtt elküldésre kerül az is, amit éppen néz, például az igeszakasz vagy a megnyitott naplóbejegyzés. Ezután csak az kerül elküldésre, amit az asszisztens elolvasni választ.

- **Licencelt szöveg**: ha kikapcsolja a Beállítások › AI-asszisztens alatt, egyetlen szerzői jogvédett modul szövege sem kerül elküldésre. A licencelt Bibliát egy közkincs Biblia váltja fel, a licencelt kommentárok, szótárak és könyvek pedig kimaradnak.
- Minden AI-eszköz csak olvashat és kereshet. Egyik sem módosíthat fájlokat.
- Minden eszköz saját előzményt vezet a kérdéseiről, ahogy akkor is, amikor Ön maga használja.
