<!-- source: ask.md 3b954779c694 -->

# Vragen

Vragen beantwoordt vragen over alles wat u bekijkt: een passage, een woord, zoekresultaten, een dagboekitem of een boek. Het antwoord komt uit uw eigen commentaren, lexicons en woordenboeken, met de bronnen erbij. Het antwoordt vanuit een pinksterverstaan van het historische christelijke geloof en beschrijft andere opvattingen eerlijk.

- Chats blijven op uw computer: u vindt ze onder **Onlangs** op elk paneel van Vragen. Een chat openen brengt u terug naar waar hij begon.
- **Toevoegen aan dagboek**, onder een antwoord, bewaart het als nieuw dagboekitem.
- Na elk antwoord stelt het vraagvak in grijs een vervolgvraag voor; → of Tab typt die in. Zet dit uit in Instellingen › AI-assistent › **Stel een vervolgvraag voor**.
- Vragen kent ook deze handleiding, dus u kunt vragen hoe u iets in de app doet ("hoe verberg ik mijn markeringen?").

<!-- github -->
**Inhoud:** [Claude Code, Codex, Antigravity of Copilot](#claude-code-codex-antigravity-or-copilot) · [Antwoorden uit uw bibliotheek](#answers-from-your-library) · [Wat er wordt verstuurd](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity of Copilot

Vragen gebruikt een AI-tool die u al op deze computer hebt geïnstalleerd en waarin u bent aangemeld, dus uw eigen account wordt gebruikt:

- **Claude Code**: Claude Opus, Sonnet en Haiku, telkens de nieuwste van elk (een nieuwe Sonnet verschijnt zonder update van de app).
- **Codex**: de modellen die uw Codex-account biedt.
- **Antigravity**: de modellen die uw Google-account biedt, zoals Gemini.
- **GitHub Copilot**: welk model uw abonnement ook toestaat.

Kies een model in het menu op een paneel van Vragen; het wordt dan de standaard. Instellingen › AI-assistent toont welke tools gevonden zijn.

**Als er geen tool geïnstalleerd is, is Vragen verborgen.** Installeer er een en meld u aan<!-- mac --> (voer Codex of Antigravity een keer uit in Terminal)<!-- /mac -->, open dan Instellingen, en Vragen verschijnt.

<!-- windows -->
Installeer op Windows elke tool in het Windows-account waarin u de app gebruikt: een tool en de aanmelding ervan horen bij één account.

| Tool | Installeren met |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` in PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` in PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Meld u daarna aan: `claude`, `agy`, `codex login` of `copilot` (typ `/login`). Een terminal die vóór de installatie geopend is, vindt de tool misschien niet: meld u af bij Windows en weer aan.
<!-- /windows -->

## Antwoorden uit uw bibliotheek

Bij een vraag over een passage geeft de app de assistent wat uw bibliotheek erover heeft: commentaren, de passage in elke bijbel, lexiconartikelen, woordenboeken, verschillen met de KJV, en naslagwerken die de versen aanhalen.

- De assistent bepaalt wat hij nodig heeft. Een korte vraag wordt meteen beantwoord; bij "hoe verschillen de commentatoren?" gaat hij ze lezen en vergelijken.
- Hij krijgt de opdracht bij elk punt de bron te noemen, en te zeggen wanneer uw bibliotheek niets heeft.
- **Mijn dagboek meenemen** (Instellingen › AI-assistent, eerst uit) voegt uw items over de passage toe.
- Zet **Mijn bibliotheek doorzoeken** (Instellingen › AI-assistent) uit om hem alleen de tekst van de passage te geven.

Boeken en overdenkingen werken op dezelfde manier: de assistent kan het hele boek doorzoeken.

## Wat er wordt verstuurd

De eerste vraag gaat mee met wat u bekijkt, zoals de passage of het geopende dagboekitem. Daarna wordt alleen verstuurd wat de assistent zelf kiest te lezen.

- **Gelicentieerde tekst**: zet dit uit in Instellingen › AI-assistent, en er wordt geen tekst van auteursrechtelijk beschermde modules verstuurd. Een gelicentieerde bijbel wordt vervangen door een uit het publieke domein, en gelicentieerde commentaren, woordenboeken en boeken worden weggelaten.
- Elke AI-tool mag alleen lezen en zoeken. Geen enkele kan bestanden wijzigen.
- Elke tool houdt zijn eigen geschiedenis van uw vragen bij, net als wanneer u hem zelf gebruikt.
