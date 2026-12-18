<!-- source: journal.md 0d7a92feda8d -->

# Denník

<sub>[Funkcie](features.md) › Denník</sub>

[Písanie](#write) · [Počúvanie a sústredenie](#listen-and-focus) · [Pýtaj sa na svoj denník](#ask-about-your-journal) · [Tlač](#print) · [Pravopis a gramatika](#spelling-and-grammar) · [Kde je uložený](#where-its-kept)

## Písanie

⌘N začne datovaný záznam. Každý záznam je prepojený s veršami, o ktorých je, a zobrazuje sa pri nich v [Čítať](app:read).

Panel nástrojov má nadpisy, tučné písmo, kurzívu, zoznamy a citácie a dokáže:

- zvýrazňovať, tými istými ôsmimi farbami ako Čítať a knihy
- vložiť verš z Biblie alebo naň odkázať
- pridať štítok

Vpravo na paneli nástrojov:

- **Zobraziť v <!-- mac -->Finderi<!-- /mac --><!-- windows -->Prieskumníkovi<!-- /windows --><!-- github -->Finderi (Mac) alebo Prieskumníkovi (Windows)<!-- /github -->** ukáže súbor záznamu.
- **Tlačiť** vytlačí alebo uloží záznamy: pozri [Tlač](#print).
- **Odstrániť záznam** ho odstráni, keď to potvrdíš.

**Nevieš začať?** V prázdnom zázname **Nevieš začať? Vyžiadaj si podnet** požiada AI asistenta o tému na písanie.

**Štítky.** Napíš # v zázname a vyber štítok zo zoznamu: najprv tvoje témy zvýraznení, potom štítky, ktoré používaš najčastejšie. Šípkami a klávesom Enter jeden vyberieš.

**Odkazy.** Pod názvom **Prepojené s** uvádza verše a odseky kníh, ku ktorým záznam patrí. Kliknutím na jeden tam prejdeš; × vedľa neho prepojenie zruší.

**Hľadanie záznamov.** Štítky nad zoznamom záznamov ho filtrujú: najpoužívanejšie sú prvé a **+n ďalších** ukáže zvyšok (**Menej** ich skryje). Pole nad nimi filtruje podľa slov, štítkov (s # alebo bez) alebo veršov; Esc ho vymaže.

**Odkazy na verše**, ktoré napíšeš, sa stanú odkazmi. Ukáž na jeden a prečítaš si verš; kliknutím ho otvoríš. Funguje väčšina spôsobov zápisu odkazu, aj bežné preklepy („Isiah“).

⌘F hľadá v zázname a ⌥⌘F nahrádza.

## Počúvanie a sústredenie

**Počúvať** (vpravo hore) alebo ⌘P číta záznam nahlas a zvýrazňuje každé slovo. Medzerník alebo ⌘P pozastaví a F7 a F9 prejdú na predchádzajúci alebo ďalší záznam.

**Režim sústredenia** (⌘.) skryje všetko okrem záznamu. Esc ho ukončí.

## Pýtaj sa na svoj denník

**Opýtať sa** (vpravo na paneli nástrojov) má dve možnosti:

- **Tento záznam**: o zázname a jeho veršoch. Ak sa chceš opýtať len na časť textu, najprv ju vyber. **Vložiť do záznamu** pridá odpoveď.
- **Celý denník**: o všetkých záznamoch, ktoré zoznam ukazuje, takže štítok alebo filter ho zúži. Napríklad: „Ktoré témy sa stále vracajú?“

Odpoveď z Opýtať sa kdekoľvek v aplikácii môžeš jedným kliknutím pridať do denníka.

## Tlač

**Tlačiť** (tlačidlo tlačiarne na paneli nástrojov) uloží záznamy ako PDF alebo ako jeden súbor Markdown. V časti **Záznamy** vyber:

- **Tento záznam**.
- **K** jeho veršom alebo jeho kapitole: všetky záznamy, ktoré k nim boli napísané.
- **Záznamy v zozname**: štítok alebo filter ho zúži.
- **Od** tohto mesiaca, za posledné 3 mesiace, tento rok alebo zvolené dátumy.

Naraz sa vytlačí až 50 záznamov. Pri 3 alebo viacerých sa PDF otvára obálkou: dátumy, koľko si napísal a kde v Biblii záznamy sú.

| Možnosť | Čo robí |
| --- | --- |
| Poradie | Najstaršie alebo najnovšie prvé |
| Skupina | Žiadne, podľa štítku (prvý štítok každého záznamu) alebo podľa knihy (podľa jeho prvého verša) |

V časti **Zahrnúť** zaškrtni, čo pridať:

| Možnosť | Čo pridá |
| --- | --- |
| Text veršov každého záznamu | Z Biblie, ktorú čítaš |
| Tvojimi slovami | Mená, ktoré používaš pre Boha, slová a frázy, ktoré opakuješ, kedy píšeš a čo si zvýraznil. Vypočíta sa v tvojom počítači; nič sa nikam neposiela |
| Každý záznam na novej strane | Strana pre každý záznam |
| Prehľad od AI asistenta | Ako spolu záznamy súvisia a ich hlavné témy |

Každá strana je očíslovaná a PDF sa otvorí, keď sa uloží.

## Pravopis a gramatika

Aplikácia kontroluje pravopis (červené podčiarknutie) a gramatiku (modré podčiarknutie). Kliknutím na podčiarknuté slovo dostaneš návrhy. Slová a frázy z KJV, napríklad „maketh“ a „thou art“, sa neoznačujú.

- **Pravopis**: vlastná kontrola pravopisu <!-- mac -->macOS<!-- /mac --><!-- windows -->Windows<!-- /windows --><!-- github -->systému (macOS alebo Windows)<!-- /github -->.
- **Gramatika**: Harper, ktorý beží v tvojom počítači: nič, čo napíšeš, sa nikam neposiela.

Kontrolu gramatiky môžeš vypnúť v Nastavenia › Denník.

## Kde je uložený

Záznamy sú súbory Markdown, jeden na mesiac, v priečinku Two-edged Sword v tvojom priečinku Dokumenty. Ak ich chceš používať v aplikácii na poznámky, ktorá pracuje so súbormi Markdown, napríklad [Brainstead](https://brainstead.davies.co.za/), vyber jeden z jej priečinkov v Nastavenia › Denník.

Zmeny urobené tam sa v aplikácii prejavia do niekoľkých sekúnd.
