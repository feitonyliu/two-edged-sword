<!-- source: ask.md b55cf8f8e1c6 -->

# Chiedi

Chiedi risponde a domande su qualunque cosa tu stia guardando: un passo, una parola, risultati di ricerca, una voce di diario o un libro. Risponde basandosi sui tuoi commenti, lessici e dizionari, e cita le sue fonti. Risponde secondo una comprensione pentecostale della fede cristiana storica e descrive con equità le altre posizioni.

- Le chat restano sul tuo computer: le trovi sotto **Recenti** in qualsiasi pannello di Chiedi. Aprirne una ti riporta dove era iniziata.
- **Aggiungi al diario**, sotto una risposta, la salva come nuova voce di diario.
- Dopo ogni risposta, la casella della domanda suggerisce in grigio una domanda successiva; → o Tab la inserisce. Disattivalo in Impostazioni › Assistente AI › **Suggerisci una domanda successiva**.
- Chiedi conosce anche questa guida, quindi puoi chiedere come fare qualcosa nell'app ("come nascondo le mie evidenziazioni?").

<!-- github -->
**Indice:** [Claude Code, Codex, Antigravity o Copilot](#claude-code-codex-antigravity-or-copilot) · [Risposte dalla tua libreria](#answers-from-your-library) · [Cosa viene inviato](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity o Copilot

Chiedi usa uno strumento AI che hai già installato e con cui hai già fatto l'accesso su questo computer, quindi usa il tuo account:

- **Claude Code**: Claude Opus, Sonnet e Haiku, ciascuno il più recente del suo tipo (un nuovo Sonnet compare senza aggiornare l'app).
- **Codex**: i modelli offerti dal tuo account Codex.
- **Antigravity**: i modelli offerti dal tuo account Google, come Gemini.
- **GitHub Copilot**: il modello consentito dal tuo piano.

Scegli un modello dal menu in qualsiasi pannello di Chiedi; diventa quello predefinito. Impostazioni › Assistente AI mostra quali strumenti sono stati trovati.

**Se nessuno strumento è installato, Chiedi è nascosto.** Installane uno e accedi<!-- mac --> (esegui Codex o Antigravity una volta nel Terminale)<!-- /mac -->, poi apri le Impostazioni e appare Chiedi.

<!-- windows -->
Su Windows, installa ogni strumento nell'account di Windows con cui usi l'app: uno strumento e il suo accesso appartengono a un solo account.

| Strumento | Installalo con |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` in PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` in PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Poi accedi: `claude`, `agy`, `codex login` o `copilot` (scrivi `/login`). Un terminale aperto prima dell'installazione potrebbe non trovare lo strumento: esci da Windows e accedi di nuovo.
<!-- /windows -->

## Risposte dalla tua libreria

Per una domanda su un passo, l'app dà all'assistente il materiale della tua libreria che lo riguarda: commenti, il passo in ogni Bibbia, voci dei lessici, dizionari, differenze dalla KJV e libri di consultazione che citano i versetti.

- L'assistente decide di cosa ha bisogno. A una domanda veloce risponde subito; "in che cosa differiscono i commentatori?" lo porta a leggerli e confrontarli.
- Gli viene chiesto di citare la fonte di ogni punto e di dire quando la tua libreria non ha nulla.
- **Includi il mio diario** (Impostazioni › Assistente AI, disattivato all'inizio) aggiunge le tue voci sul passo.
- Disattiva **Cerca nella mia libreria** (Impostazioni › Assistente AI) per dargli solo il testo del passo.

Libri e meditazioni funzionano allo stesso modo: l'assistente può cercare nell'intero libro.

## Cosa viene inviato

La prima domanda viene inviata insieme a ciò che stai guardando, come il passo o la voce di diario aperta. Dopo di che viene inviato solo ciò che l'assistente sceglie di leggere.

- **Testo con licenza**: disattivalo in Impostazioni › Assistente AI e non viene inviato il testo di alcun modulo protetto da diritti d'autore. Una Bibbia con licenza viene sostituita con una di pubblico dominio, e commenti, dizionari e libri con licenza vengono esclusi.
- Ogni strumento AI può solo leggere e cercare. Nessuno di essi può modificare i file.
- Ogni strumento conserva la propria cronologia delle tue domande, come fa quando lo usi da solo.
