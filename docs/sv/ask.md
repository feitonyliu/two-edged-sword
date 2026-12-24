<!-- source: ask.md b55cf8f8e1c6 -->

# Fråga

Fråga svarar på frågor om det du tittar på: ett avsnitt, ett ord, sökresultat, en dagboksanteckning eller en bok. Den svarar ur dina egna kommentarer, lexikon och ordböcker, och anger sina källor. Den svarar utifrån en pentekostal förståelse av den historiska kristna tron och beskriver andra synsätt rättvist.

- Chattarna stannar på din dator: du hittar dem under **Senast** på varje Fråga-panel. Öppnar du en kommer du tillbaka dit den började.
- **Lägg till i dagboken**, under ett svar, sparar det som en ny dagboksanteckning.
- Efter varje svar föreslår frågerutan en nästa fråga i grått; → eller Tab skriver in den. Stäng av det i Inställningar › AI-assistent › **Föreslå en nästa fråga**.
- Fråga känner också till den här guiden, så du kan fråga hur du gör något i appen (”hur döljer jag mina markeringar?”).

<!-- github -->
**Innehåll:** [Claude Code, Codex, Antigravity eller Copilot](#claude-code-codex-antigravity-or-copilot) · [Svar ur ditt bibliotek](#answers-from-your-library) · [Vad som skickas](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity eller Copilot

Fråga kör ett AI-verktyg som du redan har installerat och är inloggad i på den här datorn, så det använder ditt eget konto:

- **Claude Code**: Claude Opus, Sonnet och Haiku, var och en den nyaste i sitt slag (en ny Sonnet dyker upp utan att appen uppdateras).
- **Codex**: de modeller ditt Codex-konto erbjuder.
- **Antigravity**: de modeller ditt Google-konto erbjuder, som Gemini.
- **GitHub Copilot**: den modell ditt abonnemang tillåter.

Välj en modell i menyn på valfri Fråga-panel; den blir standard. Inställningar › AI-assistent visar vilka verktyg som hittades.

**Om inget verktyg är installerat döljs Fråga.** Installera ett och logga in<!-- mac --> (kör Codex eller Antigravity en gång i Terminal)<!-- /mac -->, öppna sedan Inställningar, så visas Fråga.

<!-- windows -->
I Windows installerar du varje verktyg i det Windows-konto du använder appen i: ett verktyg och dess inloggning hör till ett konto.

| Verktyg | Installera det med |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` i PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` i PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Logga sedan in: `claude`, `agy`, `codex login` eller `copilot` (skriv `/login`). En terminal som öppnades före installationen kanske inte hittar verktyget: logga ut från Windows och in igen.
<!-- /windows -->

## Svar ur ditt bibliotek

För en fråga om ett avsnitt ger appen assistenten ditt biblioteks material om det: kommentarer, avsnittet i varje bibel, lexikonartiklar, ordböcker, skillnader mot KJV, och uppslagsböcker som citerar verserna.

- Assistenten avgör vad den behöver. En snabb fråga besvaras direkt; ”hur skiljer sig kommentatorerna åt?” får den att läsa och jämföra dem.
- Den är instruerad att ange källan för varje punkt, och att säga till när ditt bibliotek inte har något.
- **Inkludera min dagbok** (Inställningar › AI-assistent, avstängt från början) lägger till dina anteckningar om avsnittet.
- Stäng av **Sök i mitt bibliotek** (Inställningar › AI-assistent) för att bara ge den avsnittets text.

Böcker och andakter fungerar på samma sätt: assistenten kan söka i hela boken.

## Vad som skickas

Den första frågan skickas med det du tittar på, som avsnittet eller den öppna dagboksanteckningen. Därefter skickas bara det som assistenten väljer att läsa.

- **Licensierad text**: stäng av den i Inställningar › AI-assistent så skickas ingen upphovsrättsskyddad moduls text. En licensierad bibel byts mot en som är allmän egendom, och licensierade kommentarer, ordböcker och böcker utelämnas.
- Varje AI-verktyg får bara läsa och söka. Inget av dem kan ändra filer.
- Varje verktyg sparar sin egen historik över dina frågor, som när du använder det själv.
