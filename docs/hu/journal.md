<!-- source: journal.md 0d7a92feda8d -->

# Napló

<sub>[Funkciók](features.md) › Napló</sub>

[Írás](#write) · [Hallgatás és fókusz](#listen-and-focus) · [Kérdezés a naplójáról](#ask-about-your-journal) · [Nyomtatás](#print) · [Helyesírás és nyelvtan](#spelling-and-grammar) · [Hol tárolódik](#where-its-kept)

## Írás

A ⌘N dátummal ellátott bejegyzést kezd. Minden bejegyzés azokhoz az igékhez kapcsolódik, amelyekről szól, és az [Olvasásban](app:read) mellettük jelenik meg.

Az eszköztáron címsorok, félkövér, dőlt, listák és idézetek vannak, továbbá:

- kiemelés, ugyanazzal a nyolc színnel, mint az Olvasásban és a könyvekben
- ige beszúrása a Bibliából, vagy hivatkozás egy igére
- címke hozzáadása

Az eszköztár jobb oldalán:

- A **Megjelenítés itt: <!-- mac -->Finder<!-- /mac --><!-- windows -->Fájlkezelő<!-- /windows --><!-- github -->Finder (Mac) vagy Fájlkezelő (Windows)<!-- /github -->** megmutatja a bejegyzés fájlját.
- A **Nyomtatás** kinyomtatja vagy elmenti a bejegyzéseket: lásd a [Nyomtatás](#print) részt.
- A **Bejegyzés törlése** törli a bejegyzést, miután megerősítette.

**Elakadt?** Üres bejegyzésben az **Elakadt? Kérjen indító ötletet a kezdéshez** témát kér az AI-asszisztenstől, amelyről írhat.

**Címkék.** Írjon # jelet egy bejegyzésbe, hogy egy listából válasszon címkét: elöl a kiemelései témái, utána a leggyakrabban használt címkéi. A nyílbillentyűkkel és az Enterrel választhat.

**Hivatkozások.** A cím alatt a **Hozzárendelve:** felsorolja azokat az igéket és könyvbekezdéseket, amelyekről a bejegyzés szól. Kattintson egyre, hogy odaugorjon; a mellette lévő × megszünteti a kapcsolatot.

**Bejegyzések keresése.** A bejegyzések listája fölötti címkék szűrik a listát: elöl a leggyakrabban használtak, a **+n további** pedig a többit mutatja (a **Kevesebb** elrejti őket). A fölöttük lévő mező szavak, címkék (# jellel vagy anélkül) vagy igék szerint szűr; az Esc törli.

A beírt **igehelyek** hivatkozássá válnak. Vigye föléjük az egeret, hogy elolvassa az igét; kattintson rá, hogy megnyissa. Az igehelyek írásának legtöbb módja működik, még a gyakori elírások is („Isiah”).

A ⌘F keres a bejegyzésben, a ⌥⌘F cserél.

## Hallgatás és fókusz

A **Hallgatás** (jobbra fent) vagy a ⌘P felolvassa a bejegyzést, minden szót kiemelve. A Szóköz vagy a ⌘P szünetelteti, az F7 és az F9 pedig az előző vagy a következő bejegyzésre lép.

A **Fókusz mód** (⌘.) a bejegyzésen kívül mindent elrejt. Az Esc kilép belőle.

## Kérdezés a naplójáról

A **Kérdezés** (az eszköztártól jobbra) két lehetőséget kínál:

- **Ez a bejegyzés**: a bejegyzésről és az igéiről. Előbb jelöljön ki valamennyi szöveget, ha csak arról szeretne kérdezni. A **Beszúrás a bejegyzésbe** hozzáadja a választ.
- **Teljes napló**: minden bejegyzésről, amelyet a lista mutat, így egy címke vagy szűrő szűkíti. Például: „Milyen témák térnek vissza újra meg újra?”

A Kérdezés válasza az alkalmazásban bárhol egy kattintással hozzáadható a naplóhoz.

## Nyomtatás

A **Nyomtatás** (az eszköztár nyomtató gombja) PDF-ként vagy egyetlen Markdown-fájlként menti a bejegyzéseket. A **Bejegyzések** alatt válassza ki:

- **Ez a bejegyzés**.
- **Ehhez**: az igéihez vagy a fejezetéhez írt összes bejegyzés.
- **A lista bejegyzései**: egy címke vagy szűrő szűkíti.
- **Időszak**: ez a hónap, az utolsó 3 hónap, ez az év vagy kiválasztott dátumok.

Egyszerre legfeljebb 50 bejegyzés nyomtatható. Ha 3 vagy több van, a PDF egy borítóval kezdődik: a dátumokkal, hogy mennyit írt, és hogy a Biblia mely részeire vonatkoznak a bejegyzések.

| Lehetőség | Mit csinál |
| --- | --- |
| Sorrend | Legrégebbi vagy legújabb elöl |
| Csoportosítás | Nincs, címke szerint (minden bejegyzés első címkéje) vagy könyv szerint (az első igéjéé) |

A **Belevétel** alatt jelölje be, mit szeretne hozzáadni:

| Lehetőség | Mit ad hozzá |
| --- | --- |
| A bejegyzések igéinek szövege | Abból a Bibliából, amelyet olvas |
| A saját szavaiban | Az Istenre használt nevei, a szavak és kifejezések, amelyeket ismétel, mikor ír, és mit emelt ki. A számítógépén készül; semmi sem kerül elküldésre |
| Minden bejegyzés új oldalon | Minden bejegyzésnek egy oldal |
| Az AI-asszisztens áttekintése | Hogyan kapcsolódnak egymáshoz a bejegyzések, és mik a fő témáik |

Minden oldal számozott, és a PDF a mentés után megnyílik.

## Helyesírás és nyelvtan

Az alkalmazás ellenőrzi a helyesírást (piros aláhúzás) és a nyelvtant (kék aláhúzás). Kattintson egy aláhúzott szóra a javaslatokért. A KJV szavai és kifejezései, például a „maketh” és a „thou art”, nincsenek megjelölve.

- **Helyesírás**: <!-- mac -->a macOS<!-- /mac --><!-- windows -->a Windows<!-- /windows --><!-- github -->a rendszer (a macOS vagy a Windows)<!-- /github --> saját helyesírás-ellenőrzője.
- **Nyelvtan**: a Harper, amely a számítógépén fut: semmi sem kerül elküldésre abból, amit ír.

A nyelvtan-ellenőrzés a Beállítások › Napló alatt kapcsolható ki.

## Hol tárolódik

A bejegyzések Markdown-fájlok, havonta egy, a Dokumentumok mappán belüli Two-edged Sword mappában. Ha egy Markdown-fájlokkal dolgozó jegyzetalkalmazásban, például a [Brainsteadben](https://brainstead.davies.co.za/), szeretné használni őket, válassza ki annak egyik mappáját a Beállítások › Napló alatt.

Az ott végzett módosítások néhány másodpercen belül megjelennek az alkalmazásban.
