<!-- source: journal.md 0d7a92feda8d -->

# Dagbok

<sub>[Funksjoner](features.md) › Dagbok</sub>

[Skriv](#write) · [Lytt og fokuser](#listen-and-focus) · [Spør om dagboken din](#ask-about-your-journal) · [Skriv ut](#print) · [Stavekontroll og grammatikk](#spelling-and-grammar) · [Hvor den lagres](#where-its-kept)

## Skriv

⌘N starter et datert notat. Hvert notat er lenket til versene det handler om, og vises ved siden av dem i [Les](app:read).

Verktøylinjen har overskrifter, fet, kursiv, lister og sitater, og kan:

- utheve, i de samme åtte fargene som i Les og bøker
- sette inn et vers fra Bibelen, eller lenke til et
- legge til et stikkord

Til høyre på verktøylinjen:

- **Vis i <!-- mac -->Finder<!-- /mac --><!-- windows -->Filutforsker<!-- /windows --><!-- github -->Finder (Mac) eller Filutforsker (Windows)<!-- /github -->** viser filen til notatet.
- **Skriv ut** skriver ut eller lagrer notater: se [Skriv ut](#print).
- **Slett notat** sletter det, når du har sagt ja.

**Fast?** I et tomt notat ber **Fast? Be om et skrivetips for å komme i gang** AI-assistenten om noe å skrive om.

**Stikkord.** Skriv # i et notat for å velge et stikkord fra en liste: uthevingstemaene dine først, deretter stikkordene du bruker mest. Piltastene og Enter velger ett.

**Lenker.** Under tittelen viser **Lenket til** versene og bokavsnittene notatet handler om. Klikk ett for å gå dit; × ved siden av fjerner lenken.

**Finn notater.** Stikkordene over notatlisten filtrerer den: de du bruker mest, kommer først, og **+{n} til** viser resten (**Færre** skjuler dem). Feltet over dem filtrerer etter ord, stikkord (med eller uten #) eller vers; Esc tømmer det.

**Versreferanser** du skriver, blir lenker. Hold pekeren over en for å lese verset; klikk den for å åpne det. De fleste måter å skrive en referanse på fungerer, også vanlige feilstavinger ("Isiah").

⌘F søker i notatet, og ⌥⌘F erstatter.

## Lytt og fokuser

**Lytt** (øverst til høyre) eller ⌘P leser notatet høyt og uthever hvert ord. Mellomrom eller ⌘P setter på pause, og F7 og F9 går til forrige eller neste notat.

**Fokusmodus** (⌘.) skjuler alt annet enn notatet. Esc avslutter den.

## Spør om dagboken din

**Spør** (til høyre på verktøylinjen) har to valg:

- **Dette notatet**: om notatet og versene det har. Marker litt tekst først for å spørre om bare den. **Sett inn i notatet** legger til svaret.
- **Hele dagboken**: om alle notatene listen viser, så et stikkord eller filter avgrenser det. For eksempel: «Hvilke temaer går igjen?»

Et svar fra Spør hvor som helst i appen kan legges til i dagboken med ett klikk.

## Skriv ut

**Skriv ut** (skriverknappen på verktøylinjen) lagrer notater som PDF, eller som én Markdown-fil. Under **Oppføringer** velger du:

- **Dette notatet**.
- **Om** versene, eller kapittelet: alle notatene som er skrevet om dem.
- **Notatene i listen**: et stikkord eller filter avgrenser det.
- **Fra** denne måneden, de siste 3 månedene, dette året eller valgte datoer.

Inntil 50 notater skrives ut om gangen. Med 3 eller flere åpnes PDF-en med et forsideark: datoene, hvor mye du skrev, og hvor i Bibelen notatene hører hjemme.

| Valg | Hva det gjør |
| --- | --- |
| Rekkefølge | Eldste eller nyeste først |
| Grupper | Ingen, etter stikkord (hvert notats første stikkord) eller etter bok (boken til det første verset) |

Under **Ta med** krysser du av for det du vil legge til:

| Valg | Hva det legger til |
| --- | --- |
| Teksten til versene i hvert notat | Fra bibelen du leser |
| Med dine ord | Navnene du bruker om Gud, ordene og uttrykkene du gjentar, når du skriver, og hva du uthevet. Regnes ut på datamaskinen din; ingenting sendes noe sted |
| Hvert notat på en ny side | En side for hvert notat |
| En oversikt fra AI-assistenten | Hvordan notatene henger sammen, og de viktigste temaene |

Hver side er nummerert, og PDF-en åpnes når den er lagret.

## Stavekontroll og grammatikk

Appen sjekker stavemåte (rød understrek) og grammatikk (blå understrek). Klikk et understreket ord for å få forslag. Ord og uttrykk fra KJV, som "maketh" og "thou art", blir ikke merket.

- **Stavekontroll**: <!-- mac -->macOS'<!-- /mac --><!-- windows -->Windows'<!-- /windows --><!-- github -->systemets (macOS' eller Windows')<!-- /github --> egen stavekontroll.
- **Grammatikk**: Harper, som kjører på datamaskinen din: ingenting du skriver, sendes noe sted.

Grammatikkontrollen kan slås av i Innstillinger › Dagbok.

## Hvor den lagres

Notatene er Markdown-filer, én per måned, i mappen Two-edged Sword i Dokumenter-mappen din. Vil du bruke dem i en notatapp som håndterer Markdown-filer, som [Brainstead](https://brainstead.davies.co.za/), velger du en av mappene dens i Innstillinger › Dagbok.

Endringer som gjøres der, vises i appen i løpet av noen sekunder.
