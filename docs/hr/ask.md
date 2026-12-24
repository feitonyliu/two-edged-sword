<!-- source: ask.md 3b954779c694 -->

# Pitaj

Pitaj odgovara na pitanja o onome što gledaš: odlomku, riječi, rezultatima pretrage, unosu u dnevniku ili knjizi. Odgovara iz tvojih vlastitih komentara, leksikona i rječnika i navodi svoje izvore. Odgovara iz pentekostnog razumijevanja povijesne kršćanske vjere i pošteno opisuje druga gledišta.

- Razgovori ostaju na tvom računalu: pronađi ih pod **Nedavno** na bilo kojoj ploči Pitaj. Otvaranje jednog vraća te tamo gdje je počeo.
- **Dodaj u dnevnik**, ispod odgovora, sprema ga kao novi unos u dnevniku.
- Nakon svakog odgovora okvir za pitanje sivo predlaže sljedeće pitanje; → ili Tab ga upisuje. Isključi to u Postavke › AI pomoćnik › **Predloži sljedeće pitanje**.
- Pitaj poznaje i ovaj vodič, pa ga možeš pitati kako nešto učiniti u aplikaciji („kako sakriti svoja isticanja?”).

<!-- github -->
**Sadržaj:** [Claude Code, Codex, Antigravity ili Copilot](#claude-code-codex-antigravity-or-copilot) · [Odgovori iz tvoje knjižnice](#answers-from-your-library) · [Što se šalje](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity ili Copilot

Pitaj pokreće AI alat koji već imaš instaliran i prijavljen na ovom računalu, pa koristi tvoj vlastiti račun:

- **Claude Code**: Claude Opus, Sonnet i Haiku, svaki najnoviji svoje vrste (novi Sonnet pojavi se bez nove verzije aplikacije).
- **Codex**: modeli koje nudi tvoj račun za Codex.
- **Antigravity**: modeli koje nudi tvoj Google račun, kao što je Gemini.
- **GitHub Copilot**: bilo koji model koji tvoja pretplata dopušta.

Odaberi model iz izbornika na bilo kojoj ploči Pitaj; on postaje zadani. Postavke › AI pomoćnik prikazuju koji su alati pronađeni.

**Ako nijedan alat nije instaliran, Pitaj je skriven.** Instaliraj jedan i prijavi se<!-- mac --> (pokreni Codex ili Antigravity jednom u Terminalu)<!-- /mac -->, zatim otvori Postavke i Pitaj se pojavljuje.

<!-- windows -->
Na Windowsima instaliraj svaki alat u račun sustava Windows u kojem koristiš aplikaciju: alat i njegova prijava pripadaju jednom računu.

| Alat | Instaliraj ga s |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` u PowerShellu |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` u PowerShellu |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Zatim se prijavi: `claude`, `agy`, `codex login` ili `copilot` (upiši `/login`). Terminal otvoren prije instalacije možda neće pronaći alat: odjavi se iz Windowsa i ponovno se prijavi.
<!-- /windows -->

## Odgovori iz tvoje knjižnice

Za pitanje o odlomku aplikacija pomoćniku daje građu iz tvoje knjižnice o njemu: komentare, odlomak u svakoj Bibliji, natuknice iz leksikona, rječnike, razlike u odnosu na KJV i priručnike koji navode te retke.

- Pomoćnik odlučuje što mu treba. Na kratko pitanje odgovara odmah; „kako se komentatori razilaze?” navodi ga da ih pročita i usporedi.
- Rečeno mu je da za svaku tvrdnju navede izvor i da kaže kad tvoja knjižnica nema ništa.
- **Uključi moj dnevnik** (Postavke › AI pomoćnik, isprva isključeno) dodaje tvoje unose o odlomku.
- Isključi **Pretraži moju knjižnicu** (Postavke › AI pomoćnik) da mu daš samo tekst odlomka.

Knjige i razmišljanja rade na isti način: pomoćnik može pretražiti cijelu knjigu.

## Što se šalje

Prvo pitanje ide zajedno s onim što gledaš, primjerice odlomkom ili otvorenim unosom u dnevniku. Nakon toga šalje se samo ono što pomoćnik odluči pročitati.

- **Licencirani tekst**: isključi ga u Postavke › AI pomoćnik i ne šalje se tekst nijednog modula zaštićenog autorskim pravom. Licencirana Biblija zamjenjuje se onom u javnom vlasništvu, a licencirani komentari, rječnici i knjige izostavljaju se.
- Svaki AI alat smije samo čitati i pretraživati. Nijedan od njih ne može mijenjati datoteke.
- Svaki alat čuva vlastitu povijest tvojih pitanja, kao i kad ga sam koristiš.
