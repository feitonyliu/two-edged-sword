<!-- source: journal.md 0d7a92feda8d -->

# Dagbok

<sub>[Funktioner](features.md) › Dagbok</sub>

[Skriv](#write) · [Lyssna och fokusera](#listen-and-focus) · [Fråga om din dagbok](#ask-about-your-journal) · [Skriv ut](#print) · [Stavning och grammatik](#spelling-and-grammar) · [Var den sparas](#where-its-kept)

## Skriv

⌘N börjar en daterad anteckning. Varje anteckning kopplas till verserna den handlar om, och visas bredvid dem i [Läs](app:read).

Verktygsfältet har rubriker, fetstil, kursiv, listor och citat, och kan:

- markera, med samma åtta färger som Läs och böcker
- infoga en vers ur Bibeln, eller länka till en
- lägga till en tagg

Till höger i verktygsfältet:

- **Visa i <!-- mac -->Finder<!-- /mac --><!-- windows -->Utforskaren<!-- /windows --><!-- github -->Finder (Mac) eller Utforskaren (Windows)<!-- /github -->** visar anteckningens fil.
- **Skriv ut** skriver ut eller sparar anteckningar: se [Skriv ut](#print).
- **Ta bort anteckningen** raderar den, när du har sagt ja.

**Fastnat?** I en tom anteckning ber **Fastnat? Be om en prompt att starta med** AI-assistenten om något att skriva om.

**Taggar.** Skriv # i en anteckning för att välja en tagg ur en lista: dina markeringsteman först, sedan de taggar du använder mest. Piltangenterna och Retur väljer en.

**Länkar.** Under rubriken visar **Kopplad till** de verser och bokstycken som anteckningen handlar om. Klicka på ett för att gå dit; × bredvid tar bort kopplingen.

**Hitta anteckningar.** Taggarna ovanför listan med anteckningar filtrerar den: de du använder mest kommer först, och **+n till** visar resten (**Färre** döljer dem). Rutan ovanför dem filtrerar efter ord, taggar (med eller utan #) eller verser; Esc tömmer den.

**Bibelhänvisningar** som du skriver blir länkar. Håll pekaren över en för att läsa versen; klicka på den för att öppna den. De flesta sätt att skriva en hänvisning fungerar, även vanliga felstavningar (”Isiah”).

⌘F söker i anteckningen och ⌥⌘F ersätter.

## Lyssna och fokusera

**Lyssna** (uppe till höger) eller ⌘P läser upp anteckningen och markerar varje ord. Mellanslag eller ⌘P pausar, och F7 och F9 går till föregående eller nästa anteckning.

**Fokusläge** (⌘.) döljer allt utom anteckningen. Esc lämnar det.

## Fråga om din dagbok

**Fråga** (till höger i verktygsfältet) har två val:

- **Den här anteckningen**: om anteckningen och dess verser. Markera först lite text för att bara fråga om den. **Infoga i anteckningen** lägger till svaret.
- **Hela dagboken**: om varje anteckning som listan visar, så en tagg eller ett filter begränsar den. Till exempel: ”Vilka teman återkommer hela tiden?”

Ett svar från Fråga var som helst i appen kan läggas till i dagboken med ett klick.

## Skriv ut

**Skriv ut** (skrivarknappen i verktygsfältet) sparar anteckningar som en PDF, eller som en enda Markdown-fil. Under **Anteckningar** väljer du:

- **Den här anteckningen**.
- **Om** dess verser, eller dess kapitel: varje anteckning som skrivits om dem.
- **Anteckningarna i listan**: en tagg eller ett filter begränsar den.
- **Från** den här månaden, de senaste 3 månaderna, i år eller valda datum.

Upp till 50 anteckningar skrivs ut åt gången. Med 3 eller fler öppnas PDF:en med ett försättsblad: datumen, hur mycket du skrev, och var i Bibeln anteckningarna hör hemma.

| Alternativ | Vad det gör |
| --- | --- |
| Ordning | Äldst eller nyast först |
| Grupp | Ingen, efter tagg (varje antecknings första tagg) eller per bok (dess första vers bok) |

Under **Inkludera** kryssar du i vad som ska läggas till:

| Alternativ | Vad det lägger till |
| --- | --- |
| Texten till varje antecknings verser | Från bibeln du läser |
| Med dina egna ord | De namn du använder för Gud, de ord och uttryck du upprepar, när du skriver, och vad du markerade. Räknas fram på din dator; inget skickas någonstans |
| Varje anteckning på en ny sida | En sida för varje anteckning |
| En översikt av AI-assistenten | Hur anteckningarna hänger ihop, och deras huvudteman |

Varje sida numreras, och PDF:en öppnas när den har sparats.

## Stavning och grammatik

Appen kontrollerar stavning (röd understrykning) och grammatik (blå understrykning). Klicka på ett understruket ord för att få förslag. Ord och uttryck ur KJV, som ”maketh” och ”thou art”, markeras inte.

- **Stavning**: <!-- mac -->macOS<!-- /mac --><!-- windows -->Windows<!-- /windows --><!-- github -->systemets (macOS eller Windows)<!-- /github --> egen stavningskontroll.
- **Grammatik**: Harper, som körs på din dator: inget du skriver skickas någonstans.

Grammatikkontrollen kan stängas av i Inställningar › Dagbok.

## Var den sparas

Anteckningarna är Markdown-filer, en per månad, i mappen Two-edged Sword i din Dokument-mapp. Om du vill använda dem i en anteckningsapp som fungerar med Markdown-filer, som [Brainstead](https://brainstead.davies.co.za/), väljer du en av dess mappar i Inställningar › Dagbok.

Ändringar som görs där visas i appen inom några sekunder.
