<!-- source: ask.md 3b954779c694 -->

# Spør

Spør svarer på spørsmål om det du ser på: et tekststed, et ord, søketreff, et dagboknotat eller en bok. Den svarer ut fra dine egne kommentarer, leksikoner og ordbøker, og oppgir kildene. Den svarer ut fra en pentekostal forståelse av den historiske kristne troen, og beskriver andre syn rettferdig.

- Chattene blir liggende på datamaskinen din: du finner dem under **Nylig** på ethvert Spør-panel. Åpner du en, kommer du tilbake dit den startet.
- **Legg til i dagboken**, under et svar, lagrer det som et nytt dagboknotat.
- Etter hvert svar foreslår spørsmålsfeltet et nytt spørsmål i grått; → eller Tab skriver det inn. Slå det av i Innstillinger › AI-assistent › **Foreslå et nytt spørsmål**.
- Spør kjenner også denne veiledningen, så du kan spørre hvordan du gjør noe i appen («hvordan skjuler jeg uthevingene mine?»).

<!-- github -->
**Innhold:** [Claude Code, Codex, Antigravity eller Copilot](#claude-code-codex-antigravity-or-copilot) · [Svar fra biblioteket ditt](#answers-from-your-library) · [Hva som sendes](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity eller Copilot

Spør kjører et AI-verktøy du allerede har installert og er logget inn i på denne datamaskinen, så det bruker din egen konto:

- **Claude Code**: Claude Opus, Sonnet og Haiku, hver den nyeste i sitt slag (en ny Sonnet dukker opp uten at appen oppdateres).
- **Codex**: modellene Codex-kontoen din tilbyr.
- **Antigravity**: modellene Google-kontoen din tilbyr, som Gemini.
- **GitHub Copilot**: den modellen abonnementet ditt gir tilgang til.

Velg en modell fra menyen på et hvilket som helst Spør-panel; den blir standard. Innstillinger › AI-assistent viser hvilke verktøy som ble funnet.

**Er ingen verktøy installert, er Spør skjult.** Installer ett og logg inn<!-- mac --> (kjør Codex eller Antigravity én gang i Terminal)<!-- /mac -->, åpne deretter Innstillinger, så vises Spør.

<!-- windows -->
På Windows installerer du hvert verktøy i den Windows-kontoen du bruker appen i: et verktøy og innloggingen til det hører til én konto.

| Verktøy | Installer det med |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` i PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` i PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Logg deretter inn: `claude`, `agy`, `codex login` eller `copilot` (skriv `/login`). En terminal som ble åpnet før installeringen, finner kanskje ikke verktøyet: logg ut av Windows og inn igjen.
<!-- /windows -->

## Svar fra biblioteket ditt

Ved et spørsmål om et tekststed gir appen assistenten det biblioteket ditt har om det: kommentarer, tekststedet i hver bibel, leksikonoppføringer, ordbøker, forskjeller fra KJV, og oppslagsverk som siterer versene.

- Assistenten avgjør selv hva den trenger. Et raskt spørsmål besvares med en gang; «hvordan er kommentatorene uenige?» får den til å lese og sammenligne dem.
- Den er bedt om å oppgi kilden for hvert punkt, og si fra når biblioteket ditt ikke har noe.
- **Ta med dagboken min** (Innstillinger › AI-assistent, av i starten) legger til notatene dine om tekststedet.
- Slå av **Søk i biblioteket mitt** (Innstillinger › AI-assistent) for å gi den bare teksten i tekststedet.

Bøker og andakter fungerer på samme måte: assistenten kan søke i hele boken.

## Hva som sendes

Det første spørsmålet sendes sammen med det du ser på, for eksempel tekststedet eller det åpne dagboknotatet. Etter det sendes bare det assistenten velger å lese.

- **Lisensiert tekst**: slå den av i Innstillinger › AI-assistent, så sendes ingen tekst fra moduler med opphavsrett. En lisensiert bibel byttes ut med en som er fri for opphavsrett, og lisensierte kommentarer, ordbøker og bøker utelates.
- Hvert AI-verktøy får bare lese og søke. Ingen av dem kan endre filer.
- Hvert verktøy fører sin egen historikk over spørsmålene dine, slik det gjør når du bruker det selv.
