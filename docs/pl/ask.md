<!-- source: ask.md b55cf8f8e1c6 -->

# Zapytaj

Zapytaj odpowiada na pytania o to, na co właśnie patrzysz: fragment, słowo, wyniki wyszukiwania, wpis w dzienniku lub książkę. Odpowiada na podstawie Twoich własnych komentarzy, leksykonów i słowników i podaje swoje źródła. Odpowiada z zielonoświątkowego rozumienia historycznej wiary chrześcijańskiej i uczciwie opisuje inne poglądy.

- Rozmowy zostają na Twoim komputerze: znajdziesz je w menu **Ostatnie** na każdym panelu Zapytaj. Otwarcie rozmowy przenosi Cię tam, gdzie się zaczęła.
- **Dodaj do dziennika** pod odpowiedzią zapisuje ją jako nowy wpis w dzienniku.
- Po każdej odpowiedzi pole pytania podpowiada szarym tekstem kolejne pytanie; → lub Tab je wpisuje. Możesz to wyłączyć w Ustawienia › Asystent AI › **Podpowiadaj kolejne pytanie**.
- Zapytaj zna też ten przewodnik, więc możesz zapytać, jak coś zrobić w aplikacji („jak ukryć moje podświetlenia?”).

<!-- github -->
**Spis treści:** [Claude Code, Codex, Antigravity lub Copilot](#claude-code-codex-antigravity-or-copilot) · [Odpowiedzi z Twojej biblioteki](#answers-from-your-library) · [Co jest wysyłane](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity lub Copilot

Zapytaj uruchamia narzędzie AI, które masz już zainstalowane i zalogowane na tym komputerze, więc korzysta z Twojego własnego konta:

- **Claude Code**: Claude Opus, Sonnet i Haiku, każdy w najnowszej wersji (nowy Sonnet pojawia się bez aktualizacji aplikacji).
- **Codex**: modele, które oferuje Twoje konto Codex.
- **Antigravity**: modele, które oferuje Twoje konto Google, np. Gemini.
- **GitHub Copilot**: model, na który pozwala Twój plan.

Wybierz model z menu na dowolnym panelu Zapytaj; staje się on domyślnym. Ustawienia › Asystent AI pokazują, które narzędzia zostały znalezione.

**Jeśli nie ma zainstalowanego żadnego narzędzia, Zapytaj jest ukryte.** Zainstaluj jedno i zaloguj się<!-- mac --> (uruchom raz Codex lub Antigravity w Terminalu)<!-- /mac -->, a potem otwórz Ustawienia — Zapytaj się pojawi.

<!-- windows -->
W systemie Windows zainstaluj każde narzędzie na tym koncie Windows, na którym używasz aplikacji: narzędzie i jego logowanie należą do jednego konta.

| Narzędzie | Instalacja |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` w PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` w PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Następnie zaloguj się: `claude`, `agy`, `codex login` lub `copilot` (wpisz `/login`). Terminal otwarty przed instalacją może nie znaleźć narzędzia: wyloguj się z Windows i zaloguj ponownie.
<!-- /windows -->

## Odpowiedzi z Twojej biblioteki

Przy pytaniu o fragment aplikacja przekazuje asystentowi materiały z Twojej biblioteki na jego temat: komentarze, ten fragment w każdej Biblii, hasła z leksykonów, słowniki, różnice względem KJV i książki źródłowe, które cytują te wersety.

- Asystent sam decyduje, czego potrzebuje. Na krótkie pytanie odpowiada od razu; pytanie „czym różnią się komentatorzy?” sprawia, że czyta ich i porównuje.
- Ma polecenie podawać źródło każdej myśli i mówić, gdy w Twojej bibliotece nic nie ma.
- **Uwzględniaj mój dziennik** (Ustawienia › Asystent AI, na początku wyłączone) dodaje Twoje wpisy o tym fragmencie.
- Wyłącz **Przeszukuj moją bibliotekę** (Ustawienia › Asystent AI), aby przekazywać tylko tekst fragmentu.

Książki i rozważania działają tak samo: asystent może przeszukać całą książkę.

## Co jest wysyłane

Pierwsze pytanie jest wysyłane razem z tym, na co patrzysz, np. z fragmentem lub otwartym wpisem w dzienniku. Potem wysyłane jest tylko to, co asystent sam postanowi przeczytać.

- **Tekst na licencji**: gdy go wyłączysz w Ustawienia › Asystent AI, nie jest wysyłany tekst żadnego modułu chronionego prawem autorskim. Biblia na licencji jest zastępowana Biblią z domeny publicznej, a komentarze, słowniki i książki na licencji są pomijane.
- Każde narzędzie AI może tylko czytać i wyszukiwać. Żadne z nich nie może zmieniać plików.
- Każde narzędzie przechowuje własną historię Twoich pytań, tak jak wtedy, gdy używasz go samodzielnie.
