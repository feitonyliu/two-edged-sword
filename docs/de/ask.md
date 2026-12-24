<!-- source: ask.md b55cf8f8e1c6 -->

# Fragen

Fragen beantwortet Fragen zu allem, was Sie gerade ansehen: eine Bibelstelle, ein Wort, Suchergebnisse, einen Tagebucheintrag oder ein Buch. Die Antworten stützen sich auf Ihre eigenen Kommentare, Lexika und Wörterbücher und nennen ihre Quellen. Die Antworten gehen von einem pfingstlichen Verständnis des historischen christlichen Glaubens aus und stellen andere Sichtweisen fair dar.

- Chats bleiben auf Ihrem Computer: Sie finden sie unter **Letzte** in jedem Fragen-Feld. Wenn Sie einen öffnen, kehren Sie dorthin zurück, wo er begonnen hat.
- **Zum Tagebuch hinzufügen** unter einer Antwort speichert sie als neuen Tagebucheintrag.
- Nach jeder Antwort schlägt das Fragefeld in Grau eine nächste Frage vor; → oder Tab übernimmt sie. Schalten Sie das unter Einstellungen › AI-Assistent › **Nächste Frage vorschlagen** aus.
- Fragen kennt auch diese Anleitung, sodass Sie fragen können, wie etwas in der App geht („Wie blende ich meine Markierungen aus?“).

<!-- github -->
**Inhalt:** [Claude Code, Codex, Antigravity oder Copilot](#claude-code-codex-antigravity-or-copilot) · [Antworten aus Ihrer Bibliothek](#answers-from-your-library) · [Was gesendet wird](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity oder Copilot

Fragen nutzt ein AI-Werkzeug, das Sie auf diesem Computer bereits installiert und angemeldet haben; es verwendet also Ihr eigenes Konto:

- **Claude Code**: Claude Opus, Sonnet und Haiku, jeweils das neueste seiner Art (ein neues Sonnet erscheint ohne App-Update).
- **Codex**: die Modelle, die Ihr Codex-Konto bietet.
- **Antigravity**: die Modelle, die Ihr Google-Konto bietet, etwa Gemini.
- **GitHub Copilot**: welches Modell Ihr Abo auch erlaubt.

Wählen Sie in jedem Fragen-Feld ein Modell aus dem Menü; es wird zur Voreinstellung. Einstellungen › AI-Assistent zeigt, welche Werkzeuge gefunden wurden.

**Ist kein Werkzeug installiert, ist Fragen ausgeblendet.** Installieren Sie eines und melden Sie sich an<!-- mac --> (führen Sie Codex oder Antigravity einmal im Terminal aus)<!-- /mac -->, öffnen Sie dann die Einstellungen, und Fragen erscheint.

<!-- windows -->
Unter Windows installieren Sie jedes Werkzeug in dem Windows-Benutzerkonto, in dem Sie die App verwenden: Ein Werkzeug und seine Anmeldung gehören zu einem Konto.

| Werkzeug | Installieren mit |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` in PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` in PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Melden Sie sich dann an: `claude`, `agy`, `codex login` oder `copilot` (tippen Sie `/login`). Ein Terminal, das vor der Installation geöffnet wurde, findet das Werkzeug womöglich nicht: Melden Sie sich bei Windows ab und wieder an.
<!-- /windows -->

## Antworten aus Ihrer Bibliothek

Bei einer Frage zu einer Bibelstelle gibt die App dem Assistenten das Material Ihrer Bibliothek dazu: Kommentare, die Stelle in jeder Bibel, Lexikoneinträge, Wörterbücher, Unterschiede zur KJV und Nachschlagewerke, die die Verse zitieren.

- Der Assistent entscheidet, was er braucht. Eine kurze Frage wird sofort beantwortet; „Worin unterscheiden sich die Kommentatoren?“ veranlasst ihn, sie zu lesen und zu vergleichen.
- Er ist angewiesen, für jeden Punkt die Quelle zu nennen und zu sagen, wenn Ihre Bibliothek nichts dazu hat.
- **Mein Tagebuch einbeziehen** (Einstellungen › AI-Assistent, anfangs aus) fügt Ihre Einträge zur Stelle hinzu.
- Schalten Sie **Meine Bibliothek durchsuchen** (Einstellungen › AI-Assistent) aus, um ihm nur den Text der Stelle zu geben.

Bücher und Andachten funktionieren genauso: Der Assistent kann das ganze Buch durchsuchen.

## Was gesendet wird

Die erste Frage wird zusammen mit dem gesendet, was Sie gerade ansehen, etwa der Bibelstelle oder dem geöffneten Tagebucheintrag. Danach wird nur gesendet, was der Assistent zu lesen beschließt.

- **Lizenzierter Text**: Schalten Sie ihn unter Einstellungen › AI-Assistent aus, dann wird kein Text eines urheberrechtlich geschützten Moduls gesendet. Eine lizenzierte Bibel wird durch eine gemeinfreie ersetzt, und lizenzierte Kommentare, Wörterbücher und Bücher werden weggelassen.
- Jedes AI-Werkzeug darf nur lesen und suchen. Keines von ihnen kann Dateien ändern.
- Jedes Werkzeug führt seinen eigenen Verlauf Ihrer Fragen, so wie wenn Sie es selbst verwenden.
