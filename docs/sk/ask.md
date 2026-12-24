<!-- source: ask.md 3b954779c694 -->

# Opýtať sa

Opýtať sa odpovedá na otázky o tom, na čo sa práve pozeráš: pasáž, slovo, výsledky vyhľadávania, záznam v denníku alebo kniha. Odpovedá z tvojich vlastných komentárov, lexikónov a slovníkov a uvádza zdroje. Odpovedá z letničného chápania historickej kresťanskej viery a iné názory opisuje čestne.

- Chaty zostávajú v tvojom počítači: nájdeš ich v časti **Nedávne** na každom paneli Opýtať sa. Otvorenie chatu ťa vráti tam, kde začal.
- **Pridať do denníka** pod odpoveďou ju uloží ako nový záznam v denníku.
- Po každej odpovedi pole na otázku navrhne sivou ďalšiu otázku; → alebo Tab ju vpíše. Vypneš to v Nastavenia › AI asistent › **Navrhnúť ďalšiu otázku**.
- Opýtať sa pozná aj túto príručku, takže sa môžeš opýtať, ako niečo v aplikácii urobiť („Ako skryjem svoje zvýraznenia?“).

<!-- github -->
**Obsah:** [Claude Code, Codex, Antigravity alebo Copilot](#claude-code-codex-antigravity-or-copilot) · [Odpovede z tvojej knižnice](#answers-from-your-library) · [Čo sa odosiela](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity alebo Copilot

Opýtať sa spúšťa nástroj AI, ktorý už máš v tomto počítači nainštalovaný a prihlásený, takže používa tvoje vlastné konto:

- **Claude Code**: Claude Opus, Sonnet a Haiku, vždy najnovší svojho druhu (nový Sonnet sa objaví bez aktualizácie aplikácie).
- **Codex**: modely, ktoré ponúka tvoje konto Codex.
- **Antigravity**: modely, ktoré ponúka tvoje konto Google, napríklad Gemini.
- **GitHub Copilot**: ktorýkoľvek model, ktorý tvoj plán povoľuje.

Vyber model z menu na ktoromkoľvek paneli Opýtať sa; stane sa predvoleným. Nastavenia › AI asistent ukazujú, ktoré nástroje sa našli.

**Ak nie je nainštalovaný žiadny nástroj, Opýtať sa je skryté.** Jeden nainštaluj a prihlás sa<!-- mac --> (Codex alebo Antigravity raz spusti v Termináli)<!-- /mac -->, potom otvor Nastavenia a Opýtať sa sa zobrazí.

<!-- windows -->
Vo Windows nainštaluj každý nástroj v konte Windows, v ktorom aplikáciu používaš: nástroj a jeho prihlásenie patria k jednému kontu.

| Nástroj | Inštalácia |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` v PowerShelli |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` v PowerShelli |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Potom sa prihlás: `claude`, `agy`, `codex login` alebo `copilot` (napíš `/login`). Terminál otvorený pred inštaláciou nemusí nástroj nájsť: odhlás sa z Windows a znova sa prihlás.
<!-- /windows -->

## Odpovede z tvojej knižnice

Pri otázke na pasáž dá aplikácia asistentovi materiál z tvojej knižnice, ktorý sa jej týka: komentáre, pasáž v každej Biblii, heslá z lexikónov, slovníky, rozdiely oproti KJV a príručky, ktoré verše citujú.

- Asistent sám rozhodne, čo potrebuje. Na rýchlu otázku odpovie hneď; „V čom sa komentátori líšia?“ ho prinúti ich prečítať a porovnať.
- Má pokyn uviesť zdroj pri každom bode a povedať, keď tvoja knižnica nič nemá.
- **Zahrnúť môj denník** (Nastavenia › AI asistent, spočiatku vypnuté) pridá tvoje záznamy k pasáži.
- Vypni **Prehľadávať moju knižnicu** (Nastavenia › AI asistent) a dostane len text pasáže.

Knihy a pobožnosti fungujú rovnako: asistent môže prehľadávať celú knihu.

## Čo sa odosiela

Prvá otázka sa posiela s tým, na čo sa pozeráš, napríklad s pasážou alebo otvoreným záznamom v denníku. Potom sa posiela len to, čo si asistent sám vyberie prečítať.

- **Licencovaný text**: vypni ho v Nastavenia › AI asistent a neodošle sa text žiadneho modulu chráneného autorskými právami. Licencovaná Biblia sa nahradí Bibliou, ktorá je voľným dielom, a licencované komentáre, slovníky a knihy sa vynechajú.
- Každý nástroj AI smie len čítať a vyhľadávať. Žiadny z nich nemôže meniť súbory.
- Každý nástroj si uchováva vlastnú históriu tvojich otázok, ako keď ho používaš sám.
