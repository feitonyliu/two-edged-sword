<!-- source: ask.md 3b954779c694 -->

# Zeptat se

Zeptat se odpovídá na otázky ke všemu, na co se právě díváte: k úryvku, slovu, výsledkům hledání, zápisu v deníku nebo knize. Odpovídá z vašich vlastních komentářů, lexikonů a slovníků a uvádí své zdroje. Odpovídá z letničního chápání historické křesťanské víry a jiné názory popisuje poctivě.

- Chaty zůstávají ve vašem počítači: najdete je v části **Nedávné** na každém panelu Zeptat se. Otevřením chatu se vrátíte tam, kde začal.
- **Přidat do deníku** pod odpovědí ji uloží jako nový zápis v deníku.
- Po každé odpovědi navrhne pole pro dotaz šedě další otázku; → nebo Tab ji vepíše. Vypnete to v Nastavení › asistent AI › **Navrhnout další dotaz**.
- Zeptat se zná i tohoto průvodce, takže se můžete zeptat, jak v aplikaci něco udělat („jak skryji svá zvýraznění?“).

<!-- github -->
**Obsah:** [Claude Code, Codex, Antigravity nebo Copilot](#claude-code-codex-antigravity-or-copilot) · [Odpovědi z vaší knihovny](#answers-from-your-library) · [Co se odesílá](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity nebo Copilot

Zeptat se spouští nástroj AI, který už máte v tomto počítači nainstalovaný a přihlášený, takže používá váš vlastní účet:

- **Claude Code**: Claude Opus, Sonnet a Haiku, vždy nejnovější svého druhu (nový Sonnet se objeví bez aktualizace aplikace).
- **Codex**: modely, které nabízí váš účet Codex.
- **Antigravity**: modely, které nabízí váš účet Google, například Gemini.
- **GitHub Copilot**: kterýkoli model, který váš tarif umožňuje.

Model vyberte z nabídky na kterémkoli panelu Zeptat se; stane se výchozím. Nastavení › asistent AI ukazuje, které nástroje byly nalezeny.

**Pokud není nainstalovaný žádný nástroj, Zeptat se je skryté.** Jeden nainstalujte a přihlaste se<!-- mac --> (Codex nebo Antigravity jednou spusťte v Terminálu)<!-- /mac -->, pak otevřete Nastavení a Zeptat se se objeví.

<!-- windows -->
Ve Windows nainstalujte každý nástroj do účtu Windows, ve kterém aplikaci používáte: nástroj i jeho přihlášení patří k jednomu účtu.

| Nástroj | Instalace |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` v PowerShellu |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` v PowerShellu |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Pak se přihlaste: `claude`, `agy`, `codex login` nebo `copilot` (napište `/login`). Terminál otevřený před instalací nemusí nástroj najít: odhlaste se z Windows a znovu se přihlaste.
<!-- /windows -->

## Odpovědi z vaší knihovny

U otázky k úryvku předá aplikace asistentovi materiál, který k němu máte v knihovně: komentáře, úryvek v každé Bibli, hesla z lexikonů, slovníky, rozdíly oproti KJV a příručky, které verše citují.

- Asistent sám rozhodne, co potřebuje. Na rychlou otázku odpoví hned; „v čem se komentátoři liší?“ ho přiměje je přečíst a porovnat.
- Má pokyn uvádět u každého bodu zdroj a říct, když vaše knihovna nic nemá.
- **Zahrnout můj deník** (Nastavení › asistent AI, zpočátku vypnuto) přidá vaše zápisy k úryvku.
- Vypněte **Prohledat mou knihovnu** (Nastavení › asistent AI), chcete-li mu dát jen text úryvku.

Knihy a pobožnosti fungují stejně: asistent může prohledat celou knihu.

## Co se odesílá

První otázka se odešle spolu s tím, na co se díváte, například s úryvkem nebo otevřeným zápisem v deníku. Potom se odesílá jen to, co si asistent sám vybere ke čtení.

- **Licencovaný text**: vypněte ho v Nastavení › asistent AI a neodešle se text žádného modulu chráněného autorským právem. Licencovaná Bible se nahradí Biblí, která je volným dílem, a licencované komentáře, slovníky a knihy se vynechají.
- Každý nástroj AI smí jen číst a hledat. Žádný z nich nemůže měnit soubory.
- Každý nástroj si vede vlastní historii vašich otázek, stejně jako když ho používáte sami.
