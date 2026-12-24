<!-- source: ask.md b55cf8f8e1c6 -->

# Vprašaj

Vprašaj odgovarja na vprašanja o tem, kar gledate: odlomku, besedi, zadetkih iskanja, dnevniškem vnosu ali knjigi. Odgovarja iz vaših lastnih komentarjev, leksikonov in slovarjev ter navede svoje vire. Odgovarja iz binkoštnega razumevanja zgodovinske krščanske vere in pošteno opiše druge poglede.

- Klepeti ostanejo na vašem računalniku: najdete jih pod **Nedavno** na kateri koli plošči Vprašaj. Ko enega odprete, vas vrne tja, kjer se je začel.
- **Dodaj v dnevnik** pod odgovorom ga shrani kot nov dnevniški vnos.
- Po vsakem odgovoru polje za vprašanje sivo predlaga naslednje vprašanje; → ali Tab ga vtipka. Izklopite to v Nastavitvah › AI-pomočnik › **Predlagaj naslednje vprašanje**.
- Vprašaj pozna tudi ta vodnik, zato lahko vprašate, kako nekaj narediti v aplikaciji (»kako skrijem svoje poudarke?«).

<!-- github -->
**Vsebina:** [Claude Code, Codex, Antigravity ali Copilot](#claude-code-codex-antigravity-or-copilot) · [Odgovori iz vaše knjižnice](#answers-from-your-library) · [Kaj se pošlje](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity ali Copilot

Vprašaj poganja orodje AI, ki ga že imate nameščenega in prijavljenega na tem računalniku, zato uporablja vaš lastni račun:

- **Claude Code**: Claude Opus, Sonnet in Haiku, vsak najnovejši svoje vrste (nov Sonnet se pojavi brez posodobitve aplikacije).
- **Codex**: modeli, ki jih ponuja vaš račun Codex.
- **Antigravity**: modeli, ki jih ponuja vaš Googlov račun, na primer Gemini.
- **GitHub Copilot**: kateri koli model dovoljuje vaš paket.

Model izberite v meniju na kateri koli plošči Vprašaj; postane privzeti. Nastavitve › AI-pomočnik pokažejo, katera orodja so bila najdena.

**Če ni nameščeno nobeno orodje, je Vprašaj skrit.** Namestite eno in se prijavite<!-- mac --> (Codex ali Antigravity enkrat zaženite v Terminalu)<!-- /mac -->, nato odprite Nastavitve in Vprašaj se prikaže.

<!-- windows -->
V sistemu Windows vsako orodje namestite v račun Windows, v katerem uporabljate aplikacijo: orodje in njegova prijava pripadata enemu računu.

| Orodje | Namestite ga z |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` v PowerShellu |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` v PowerShellu |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Nato se prijavite: `claude`, `agy`, `codex login` ali `copilot` (vtipkajte `/login`). Terminal, odprt pred namestitvijo, orodja morda ne najde: odjavite se iz sistema Windows in se znova prijavite.
<!-- /windows -->

## Odgovori iz vaše knjižnice

Pri vprašanju o odlomku aplikacija da pomočniku gradivo vaše knjižnice o njem: komentarje, odlomek v vsaki Bibliji, vnose v leksikonih, slovarje, razlike od KJV in priročnike, ki navajajo vrstice.

- Pomočnik sam odloči, kaj potrebuje. Na hitro vprašanje odgovori takoj; »v čem se komentatorji razlikujejo?« ga pripravi do tega, da jih prebere in primerja.
- Naročeno mu je, naj za vsako trditev navede vir in pove, kadar vaša knjižnica nima ničesar.
- **Vključi moj dnevnik** (Nastavitve › AI-pomočnik, sprva izklopljeno) doda vaše vnose o odlomku.
- Izklopite **Išči po moji knjižnici** (Nastavitve › AI-pomočnik), da mu daste samo besedilo odlomka.

Knjige in premišljevanja delujejo enako: pomočnik lahko preišče celotno knjigo.

## Kaj se pošlje

Prvo vprašanje gre skupaj s tem, kar gledate, na primer z odlomkom ali odprtim dnevniškim vnosom. Nato se pošlje samo to, kar se pomočnik odloči prebrati.

- **Licenčno besedilo**: izklopite ga v Nastavitvah › AI-pomočnik in besedilo nobenega avtorsko zaščitenega modula se ne pošlje. Licenčna Biblija se zamenja z Biblijo iz javne domene, licenčni komentarji, slovarji in knjige pa so izpuščeni.
- Vsako orodje AI sme samo brati in iskati. Nobeno ne more spreminjati datotek.
- Vsako orodje hrani svojo zgodovino vaših vprašanj, tako kot takrat, ko ga uporabljate sami.
