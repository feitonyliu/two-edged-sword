<!-- source: ask.md b55cf8f8e1c6 -->

# Întreabă

Întreabă răspunde la întrebări despre orice priviți: un pasaj, un cuvânt, rezultate de căutare, o intrare de jurnal sau o carte. Răspunde din propriile comentarii, lexicoane și dicționare și își numește sursele. Răspunde dintr-o înțelegere penticostală a credinței creștine istorice și descrie corect alte puncte de vedere.

- Conversațiile rămân pe computerul dumneavoastră: le găsiți la **Recente** pe orice panou Întreabă. Deschiderea uneia vă duce înapoi acolo unde a început.
- **Adaugă în jurnal**, sub un răspuns, îl salvează ca intrare nouă de jurnal.
- După fiecare răspuns, caseta de întrebare sugerează cu gri o întrebare următoare; → sau Tab o introduce. Dezactivați aceasta în Setări › Asistent AI › **Sugerează o întrebare următoare**.
- Întreabă cunoaște și acest ghid, așa că puteți întreba cum se face ceva în aplicație („cum îmi ascund evidențierile?”).

<!-- github -->
**Cuprins:** [Claude Code, Codex, Antigravity sau Copilot](#claude-code-codex-antigravity-or-copilot) · [Răspunsuri din biblioteca dumneavoastră](#answers-from-your-library) · [Ce se trimite](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity sau Copilot

Întreabă rulează un instrument AI pe care îl aveți deja instalat și autentificat pe acest computer, așa că folosește propriul cont:

- **Claude Code**: Claude Opus, Sonnet și Haiku, fiecare cel mai nou din felul lui (un Sonnet nou apare fără o actualizare a aplicației).
- **Codex**: modelele pe care le oferă contul Codex.
- **Antigravity**: modelele pe care le oferă contul Google, cum ar fi Gemini.
- **GitHub Copilot**: orice model permite abonamentul dumneavoastră.

Alegeți un model din meniul de pe orice panou Întreabă; devine cel implicit. Setări › Asistent AI arată ce instrumente au fost găsite.

**Dacă nu este instalat niciun instrument, Întreabă este ascuns.** Instalați unul și autentificați-vă<!-- mac --> (rulați Codex sau Antigravity o dată în Terminal)<!-- /mac -->, apoi deschideți Setările și apare Întreabă.

<!-- windows -->
Pe Windows, instalați fiecare instrument în contul Windows în care folosiți aplicația: un instrument și autentificarea lui aparțin unui singur cont.

| Instrument | Instalați-l cu |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` în PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` în PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Apoi autentificați-vă: `claude`, `agy`, `codex login` sau `copilot` (tastați `/login`). Un terminal deschis înainte de instalare s-ar putea să nu găsească instrumentul: deconectați-vă din Windows și conectați-vă din nou.
<!-- /windows -->

## Răspunsuri din biblioteca dumneavoastră

Pentru o întrebare despre un pasaj, aplicația îi dă asistentului materialul din biblioteca dumneavoastră despre el: comentarii, pasajul în fiecare Biblie, articole de lexicon, dicționare, diferențe față de KJV și cărți de referință care citează versetele.

- Asistentul decide de ce are nevoie. O întrebare scurtă primește răspuns imediat; „cum diferă comentatorii?” îl face să le citească și să le compare.
- I se cere să numească sursa pentru fiecare punct și să spună când biblioteca dumneavoastră nu are nimic.
- **Include jurnalul meu** (Setări › Asistent AI, dezactivat la început) adaugă intrările dumneavoastră despre pasaj.
- Dezactivați **Caută în biblioteca mea** (Setări › Asistent AI) pentru a-i da numai textul pasajului.

Cărțile și devoționalele funcționează la fel: asistentul poate căuta în toată cartea.

## Ce se trimite

Prima întrebare pleacă împreună cu ce priviți, de exemplu pasajul sau intrarea de jurnal deschisă. După aceea, se trimite numai ce alege asistentul să citească.

- **Text licențiat**: dezactivați-l în Setări › Asistent AI și nu se trimite textul niciunui modul protejat de drepturi de autor. O Biblie licențiată este înlocuită cu una din domeniul public, iar comentariile, dicționarele și cărțile licențiate sunt omise.
- Fiecărui instrument AI i se permite numai să citească și să caute. Niciunul nu poate modifica fișiere.
- Fiecare instrument își păstrează propriul istoric al întrebărilor dumneavoastră, ca atunci când îl folosiți direct.
