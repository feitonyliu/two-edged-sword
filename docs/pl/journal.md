<!-- source: journal.md 0d7a92feda8d -->

# Dziennik

<sub>[Funkcje](features.md) › Dziennik</sub>

[Pisanie](#write) · [Słuchanie i skupienie](#listen-and-focus) · [Pytania o dziennik](#ask-about-your-journal) · [Drukowanie](#print) · [Pisownia i gramatyka](#spelling-and-grammar) · [Gdzie jest przechowywany](#where-its-kept)

## Pisanie

⌘N zaczyna wpis z datą. Każdy wpis jest powiązany z wersetami, których dotyczy, i pokazuje się obok nich w widoku [Czytaj](app:read).

Pasek narzędzi ma nagłówki, pogrubienie, kursywę, listy i cytaty, a także pozwala:

- podświetlać, w tych samych ośmiu kolorach co w widoku Czytaj i w książkach
- wstawić werset z Biblii albo dodać do niego odnośnik
- dodać tag

Po prawej stronie paska narzędzi:

- **Pokaż w <!-- mac -->Finderze<!-- /mac --><!-- windows -->Eksploratorze plików<!-- /windows --><!-- github -->Finderze (Mac) lub Eksploratorze plików (Windows)<!-- /github -->** pokazuje plik wpisu.
- **Drukuj** drukuje lub zapisuje wpisy: zob. [Drukowanie](#print).
- **Usuń wpis** usuwa go, gdy to potwierdzisz.

**Brak pomysłu?** W pustym wpisie **Brak pomysłu? Poproś asystenta o temat na start** prosi asystenta AI o temat do pisania.

**Tagi.** Wpisz # we wpisie, aby wybrać tag z listy: najpierw Twoje motywy podświetleń, potem najczęściej używane tagi. Strzałki i Enter wybierają tag.

**Odnośniki.** Pod tytułem **Powiązano z** wymienia wersety i akapity książek, których dotyczy wpis. Kliknij jeden, aby tam przejść; × obok usuwa powiązanie.

**Wyszukiwanie wpisów.** Tagi nad listą wpisów ją filtrują: najczęściej używane są pierwsze, a **+n więcej** pokazuje resztę (**Mniej** je ukrywa). Pole nad nimi filtruje według słów, tagów (z # lub bez) albo wersetów; Esc je czyści.

**Odnośniki do wersetów**, które wpisujesz, stają się linkami. Najedź na odnośnik, aby przeczytać werset; kliknij, aby go otworzyć. Działa większość sposobów zapisu odnośnika, nawet częste literówki („Isiah”).

⌘F szuka we wpisie, a ⌥⌘F zastępuje.

## Słuchanie i skupienie

**Słuchaj** (w prawym górnym rogu) lub ⌘P czyta wpis na głos, podświetlając każde słowo. Spacja lub ⌘P wstrzymuje, a F7 i F9 przechodzą do poprzedniego lub następnego wpisu.

**Tryb skupienia** (⌘.) ukrywa wszystko oprócz wpisu. Esc go opuszcza.

## Pytania o dziennik

**Zapytaj** (po prawej stronie paska narzędzi) ma dwie opcje:

- **Ten wpis**: o wpis i jego wersety. Najpierw zaznacz fragment tekstu, aby zapytać tylko o niego. **Wstaw do wpisu** dodaje odpowiedź.
- **Cały dziennik**: o wszystkie wpisy widoczne na liście, więc tag lub filtr go zawęża. Na przykład: „Jakie tematy ciągle powracają?”

Odpowiedź z Zapytaj w dowolnym miejscu aplikacji można dodać do dziennika jednym kliknięciem.

## Drukowanie

**Drukuj** (przycisk z drukarką na pasku narzędzi) zapisuje wpisy jako PDF albo jako jeden plik Markdown. W sekcji **Wpisy** wybierz:

- **Ten wpis**.
- **Przy** jego wersetach lub rozdziale: wszystkie wpisy, które ich dotyczą.
- **Wpisy z listy**: tag lub filtr ją zawęża.
- **Od** tego miesiąca, ostatnich 3 miesięcy, tego roku lub wybranych dat.

Naraz można wydrukować do 50 wpisów. Przy 3 lub więcej PDF zaczyna się od strony tytułowej: daty, ile napisałeś i których miejsc Biblii dotyczą wpisy.

| Opcja | Co robi |
| --- | --- |
| Kolejność | Od najstarszych lub od najnowszych |
| Grupuj | Brak, wg tagu (pierwszego tagu każdego wpisu) lub wg księgi (jego pierwszego wersetu) |

W sekcji **Uwzględnij** zaznacz, co dodać:

| Opcja | Co dodaje |
| --- | --- |
| Tekst wersetów każdego wpisu | Z Biblii, którą czytasz |
| Twoimi słowami | Imiona, którymi zwracasz się do Boga, słowa i wyrażenia, które powtarzasz, kiedy piszesz i co podświetliłeś. Obliczane na Twoim komputerze; nic nie jest nigdzie wysyłane |
| Każdy wpis na nowej stronie | Osobna strona dla każdego wpisu |
| Przegląd od asystenta AI | Jak wpisy się łączą i jakie są ich główne tematy |

Każda strona jest numerowana, a PDF otwiera się po zapisaniu.

## Pisownia i gramatyka

Aplikacja sprawdza pisownię (czerwone podkreślenie) i gramatykę (niebieskie podkreślenie). Kliknij podkreślone słowo, aby zobaczyć propozycje. Słowa i wyrażenia z KJV, takie jak „maketh” i „thou art”, nie są zaznaczane.

- **Pisownia**: własny moduł sprawdzania pisowni <!-- mac -->systemu macOS<!-- /mac --><!-- windows -->systemu Windows<!-- /windows --><!-- github -->systemu (macOS lub Windows)<!-- /github -->.
- **Gramatyka**: Harper, który działa na Twoim komputerze: nic, co piszesz, nie jest nigdzie wysyłane.

Sprawdzanie gramatyki można wyłączyć w Ustawienia › Dziennik.

## Gdzie jest przechowywany

Wpisy to pliki Markdown, jeden na miesiąc, w folderze Two-edged Sword w Twoim folderze Dokumenty. Aby używać ich w aplikacji do notatek obsługującej pliki Markdown, np. [Brainstead](https://brainstead.davies.co.za/), wybierz jeden z jej folderów w Ustawienia › Dziennik.

Zmiany wprowadzone tam pojawiają się w aplikacji w ciągu kilku sekund.
