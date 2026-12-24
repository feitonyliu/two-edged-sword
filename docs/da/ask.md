<!-- source: ask.md b55cf8f8e1c6 -->

# Spørg

Spørg besvarer spørgsmål om det, du kigger på: et skriftsted, et ord, søgeresultater, et dagbogsindlæg eller en bog. Den svarer ud fra dine egne kommentarer, leksika og ordbøger og nævner sine kilder. Den svarer ud fra en pentekostal forståelse af den historiske kristne tro og beskriver andre synspunkter retfærdigt.

- Chats bliver på din computer: find dem under **Seneste** i ethvert Spørg-panel. Åbner du en, kommer du tilbage til, hvor den begyndte.
- **Føj til dagbog**, under et svar, gemmer det som et nyt dagbogsindlæg.
- Efter hvert svar foreslår spørgefeltet et nyt spørgsmål i gråt; → eller Tab skriver det ind. Slå det fra i Indstillinger › AI-assistent › **Foreslå et nyt spørgsmål**.
- Spørg kender også denne vejledning, så du kan spørge, hvordan man gør noget i appen ("hvordan skjuler jeg mine fremhævninger?").

<!-- github -->
**Indhold:** [Claude Code, Codex, Antigravity eller Copilot](#claude-code-codex-antigravity-or-copilot) · [Svar fra dit bibliotek](#answers-from-your-library) · [Hvad der sendes](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity eller Copilot

Spørg kører et AI-værktøj, du allerede har installeret og er logget ind i på denne computer, så det bruger din egen konto:

- **Claude Code**: Claude Opus, Sonnet og Haiku, hver den nyeste af sin slags (en ny Sonnet dukker op uden en opdatering af appen).
- **Codex**: de modeller, din Codex-konto tilbyder.
- **Antigravity**: de modeller, din Google-konto tilbyder, f.eks. Gemini.
- **GitHub Copilot**: den model, dit abonnement tillader.

Vælg en model i menuen i ethvert Spørg-panel; den bliver standard. Indstillinger › AI-assistent viser, hvilke værktøjer der blev fundet.

**Hvis intet værktøj er installeret, er Spørg skjult.** Installér et, og log ind<!-- mac --> (kør Codex eller Antigravity én gang i Terminal)<!-- /mac -->, åbn så Indstillinger, og Spørg vises.

<!-- windows -->
På Windows skal du installere hvert værktøj i den Windows-konto, du bruger appen i: et værktøj og dets login hører til én konto.

| Værktøj | Installér det med |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` i PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` i PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Log derefter ind: `claude`, `agy`, `codex login` eller `copilot` (skriv `/login`). En terminal, der blev åbnet før installationen, finder måske ikke værktøjet: log ud af Windows og ind igen.
<!-- /windows -->

## Svar fra dit bibliotek

Ved et spørgsmål om et skriftsted giver appen assistenten dit biblioteks materiale om det: kommentarer, skriftstedet i hver bibel, leksikonopslag, ordbøger, forskelle fra KJV og opslagsværker, der citerer versene.

- Assistenten afgør selv, hvad den har brug for. Et hurtigt spørgsmål besvares med det samme; "hvordan er kommentatorerne uenige?" får den til at læse og sammenligne dem.
- Den får besked på at nævne kilden til hvert punkt og at sige det, når dit bibliotek intet har.
- **Inkludér min dagbog** (Indstillinger › AI-assistent, slået fra fra start) tilføjer dine indlæg om skriftstedet.
- Slå **Søg i mit bibliotek** fra (Indstillinger › AI-assistent) for kun at give den skriftstedets tekst.

Bøger og andagter fungerer på samme måde: assistenten kan søge i hele bogen.

## Hvad der sendes

Det første spørgsmål sendes sammen med det, du kigger på, f.eks. skriftstedet eller det åbne dagbogsindlæg. Derefter sendes kun det, assistenten vælger at læse.

- **Licenseret tekst**: slå den fra i Indstillinger › AI-assistent, så sendes ingen ophavsretligt beskyttede modulers tekst. En licenseret bibel byttes ud med en fra offentligt domæne, og licenserede kommentarer, ordbøger og bøger udelades.
- Hvert AI-værktøj må kun læse og søge. Ingen af dem kan ændre filer.
- Hvert værktøj gemmer sin egen historik over dine spørgsmål, ligesom når du selv bruger det.
