<!-- source: library.md 2644b0a6e226 -->

# Libreria

<!-- mac -->
Su Mac, l'app legge Bibbie e libri da tre posti, e non li modifica mai:

| Cartella | Cosa |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | La tua cartella dei moduli: ciò che vi copi e i moduli che crei |
| Dentro l'app | I moduli integrati (sotto) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | La libreria di e-Sword X, se hai e-Sword X |

- Dove più di un posto ha lo stesso modulo, si usa il primo di questo elenco, a meno che tu non scelga la copia di e-Sword X sotto **Anche in e-Sword X**.
- e-Sword X non è necessario. Senza di esso, quella cartella viene saltata.
- Per escludere la libreria di e-Sword X, disattiva **Leggi e-Sword X** nella schermata Libreria.
<!-- /mac -->

<!-- windows -->
Su Windows, l'app legge Bibbie e libri da due posti, e non li modifica mai:

| Cartella | Cosa |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | La tua cartella dei moduli: ciò che vi copi e i moduli che crei |
| Dentro l'app | I moduli integrati (sotto) |

Dove entrambi hanno lo stesso modulo, si usa la copia della tua cartella dei moduli.
<!-- /windows -->

<!-- github -->
**Indice:** [La schermata Libreria](#the-library-screen) · [Moduli integrati](#built-in-modules) · [Formati](#formats) · [Aggiungere moduli](#adding-modules) · [Creare moduli](#building-modules) · [Moduli gratuiti che vale la pena avere](#free-modules-worth-having) · [Grazie a e-Sword](#thanks-to-e-sword)
<!-- /github -->

## La schermata Libreria

- Elenca ogni modulo, con la sua dimensione e le sue caratteristiche. La ⓘ accanto a uno ne mostra la descrizione, le condizioni (pubblico dominio, licenza aperta, uso non commerciale o personale) e la cartella da cui proviene. I moduli creati dall'app hanno anche una breve storia del lavoro.
- **Nel selettore** sceglie quali Bibbie compaiono nel menu della Bibbia. Il menu le raggruppa per lingua: prima l'inglese, poi le altre lingue, poi le lingue originali.
- Imposta la Bibbia predefinita e l'ordine dei [commenti](app:library#commentaries) e dei [dizionari](app:library#dictionaries).
- **Riscansiona** rileva i moduli aggiunti dopo l'avvio dell'app.
- **Mostra in <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) o <!-- /github --><!-- windows -->Esplora file<!-- /windows --><!-- github --> (Windows)<!-- /github -->** apre la tua cartella dei moduli.
<!-- mac -->
- **Leggi e-Sword X** attiva o disattiva la libreria di e-Sword X.
- [Anche in e-Sword X](app:library#copies) elenca i moduli che hanno sia l'app sia e-Sword X, e quale copia viene letta per ciascuno. La copia dell'app è quella predefinita. La ⓘ accanto a ogni scelta la spiega.
<!-- /mac -->

## Moduli integrati

L'app include questi moduli, quindi funziona senza installare altro. Sono tutti di pubblico dominio, salvo dove la tabella dice diversamente. La ⓘ di ogni modulo ne mostra i crediti.

| Modulo | Fonte |
|---|---|
| King James Version (KJV), con le parole di Cristo in rosso | eBible.org e CrossWire |
| King James Version con i numeri di Strong (KJV+) | eBible.org e CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Calcolata dalla KJV+ |
| Treasury of Scripture Knowledge (TSK), i riferimenti paralleli | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, dalla Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, dalla Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), con le parole di Cristo in rosso | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| La Settanta inglese di Brenton (1844), con gli Apocrifi | eBible.org |
| La Settanta greca di Brenton (1844), con gli Apocrifi | eBible.org |
| La Bibbia di Tyndale (1526–1534) | CrossWire, da Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (revisione di Challoner) | CrossWire |
| Vulgata latina (Clementina, 1592) | Clementine Vulgate Project |
| Nuovo Testamento della Peshitta siriaca (1905) | CrossWire |
| Le traduzioni inglesi del Nuovo Testamento della Peshitta di Murdock ed Etheridge | CrossWire |
| La Bibbia ebraica di Ginsburg (1894), e Ginsburg+ parola per parola | Progetto Ginsburg Hebrew Bible (Apache-2.0 e GPL-3.0); l'inglese di Ginsburg+ da WLC+ |
| Miqra secondo la Masora (MAM): l'Antico Testamento ebraico del Codice di Aleppo, e MAM+ parola per parola | Wikisource ebraico (CC BY-SA); l'inglese di MAM+ da WLC+ |
| Targum (aramaico): Onkelos sulla Torah, Jonathan sui Profeti, i Targum degli Scritti | Sefaria: l'Onkelos di Torat Emet, le Mikraot Gedolot, le Cronache di Wikisource |
| Targum dello Pseudo-Jonathan (aramaico) | Sefaria, da Torat Emet |
| Targum dello Pseudo-Jonathan (inglese): la traduzione di Etheridge (1862) | Sefaria; un versetto dalla sua Community Translation (CC0) |
| Targum+ e Ps-Jon+: il Targum aramaico e il Targum dello Pseudo-Jonathan parola per parola, con numeri di Strong e inglese. **Solo per uso non commerciale** (CC BY-NC) | Inglese e numeri da WLC+ (STEPBible, CC BY) dove una parola corrisponde all'ebraico, altrimenti dal dizionario di Jastrow (digitalizzazione di Sefaria, CC BY-NC) |
| LXX-Brenton+: la Settanta greca parola per parola, con gli Apocrifi, numeri di Strong e inglese | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: la Vulgata Clementina parola per parola, con numeri di Strong e inglese. **Solo per uso non commerciale** (CC BY-NC-SA) | Il tagger di Stanza, addestrato sul treebank PROIEL (CC BY-NC-SA); WORDS di Whitaker; numeri da WLC+, Byz+ e LXX-Brenton+ |
| Peshitta+: la Peshitta siriaca parola per parola, con inglese e numeri di Strong presi dal greco | Byz+ e STEPBible (CC BY), le traduzioni di Murdock ed Etheridge |
| Greek NT: Testo bizantino di maggioranza (Byz, 2018) | Robinson e Pierpont |
| Byz+: il Nuovo Testamento greco bizantino parola per parola | Robinson e Pierpont; inglese da STEPBible (CC BY) |
| Il Codice di Leningrado di Westminster (WLC), l'Antico Testamento ebraico, e WLC+ parola per parola | Open Scriptures; l'inglese di WLC+ da STEPBible (CC BY) |
| Webster's Bible con i numeri di Strong (Webster+) | eBible.org; i numeri riportati dalla KJV+ |
| Berean Standard Bible (BSB), con le parole di Cristo in rosso | berean.bible |
| Berean Standard Bible con i numeri di Strong (BSB+) | berean.bible, dalle sue tabelle di traduzione |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, dalla Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, da Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, da Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, da Wikisource |
| Spurgeon's Treasury of David (i Salmi) | CrossWire, dallo Spurgeon Archive |
| OpenBible.info Cross-References, i collegamenti che i lettori hanno votato come utili | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, dalla Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, dalla Christian Classics Ethereal Library |
| Bible Places: dove si trova ogni luogo e i versetti che lo nominano | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, edizione di Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), integrale | Edizione di Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, dalla Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: quindici mappe, dai patriarchi, l'Esodo e le tribù, attraverso il regno di Davide, i regni divisi e gli imperi assiro, babilonese e persiano, fino alla terra e al ministero di Gesù, ai viaggi di Paolo, alle sette chiese e all'Impero romano, con piante di Gerusalemme nell'Antico Testamento e ai tempi di Gesù | Disegnate per l'app, da OpenBible.info (CC BY), rilievi NASA e USGS e Natural Earth |
| Le opere di Flavio Giuseppe (traduzione di Whiston): la Vita, le Antichità, la Guerra giudaica, Contro Apione | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah di Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (edizione di Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress di Bunyan, entrambe le parti | Christian Classics Ethereal Library |
| The Practice of the Presence of God di Fratel Lorenzo | Christian Classics Ethereal Library |
| Di Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) e Rightly Dividing the Word (1921), con i loro grafici come immagini | Le scansioni dei libri stampati dell'Internet Archive |
| E. M. Bounds sulla preghiera: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity e The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps di Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology di Strong (1907), tutti e tre i volumi | Project Gutenberg |

<!-- mac -->
Se anche e-Sword X ha uno di questi moduli, puoi leggere invece la sua copia: scegli **e-Sword X** accanto a esso sotto [Anche in e-Sword X](app:library#copies) nella schermata Libreria. Quell'elenco appare solo mentre **Leggi e-Sword X** è attivo.
<!-- /mac -->

## Formati

L'app legge i formati Mac di e-Sword X:

| Estensione | Cosa |
|---|---|
| `.bbli` | Bibbie |
| `.cmti` | Commenti |
| `.dcti` | Dizionari |
| `.lexi` | Lessici |
| `.refi` | Libri di consultazione, e mappe e cronologie |
| `.devi` | Meditazioni |

La schermata Libreria dà una scheda propria alle mappe e alle cronologie, e anche ai trattati del Talmud.

Non legge i formati di e-Sword per Windows (`.bblx`, `.cmtx` e così via), né EPUB o moduli SWORD. Quando un modulo esiste in entrambi i formati, prendi quello per Mac, anche su Windows: e-Sword per Windows cifra il testo dei suoi moduli, quindi l'app non può leggerlo.

## Aggiungere moduli

<!-- mac -->
- **Da e-Sword**: scaricali nella finestra Download di e-Sword X. Finiscono nella sua libreria, che l'app legge.
<!-- /mac -->
- **Da altre fonti**: copia il file nella tua cartella dei moduli (non in una sottocartella). **Mostra in <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) o <!-- /github --><!-- windows -->Esplora file<!-- /windows --><!-- github --> (Windows)<!-- /github -->** nella schermata Libreria la apre.

Poi premi **Riscansiona**.

Su un telefono o tablet, apri ☰ › Libreria:

- **Da scaricare** elenca altri moduli: tocca il pulsante di download accanto a uno.
- **Aggiungi da File** aggiunge un file di modulo che hai sul dispositivo.
- Il cestino accanto a un modulo che hai scaricato o aggiunto lo rimuove.

## Creare moduli

Alcuni testi non sono tra i download di e-Sword. Degli script nel codice sorgente dell'app (non nell'app stessa) li creano da fonti gratuite. Richiedono Python 3, su Mac o su Windows. Metti un modulo creato nella tua cartella dei moduli e appare dopo **Riscansiona**. I loro versetti sono numerati come quelli della KJV, quindi si allineano accanto a essa in Confronta.

| Testo | Fonte |
|---|---|
| Targum (inglese), il Talmud babilonese. Il Targum aramaico e lo Pseudo-Jonathan sono integrati; creali solo se vuoi invece il testo unificato di Sefaria | Sefaria |
| Il Nuovo Testamento greco di Beza (1598), e Beza 1598+ parola per parola | textus-receptus.com, STEPBible |
| Latin+, la Vulgata di Girolamo parola per parola, con numeri di Strong (richiede la Latin Vulgate di e-Sword) | Stanza, WORDS di Whitaker, STEPBible |
| Targum+ e Ps-Jon+, parola per parola. Entrambi sono integrati; creali solo se li vuoi invece dal testo unificato di Sefaria | Sefaria, Jastrow |
| Peshitta SEDRA: la Peshitta parola per parola, con le glosse siriache e la grammatica di SEDRA | ETCBC, SEDRA |
| Il Nuovo Testamento di Reims (1582), letto dal libro scansionato | Internet Archive |
| Il Textus Receptus di Stephanus (1550), TR 1550+ parola per parola, e la Modern King James Version di Green nel testo del 1993, come MKJV 1993 (la MKJV di e-Sword è la sua revisione del 1998); ciascuno con le proprie differenze dalla KJV | CrossWire, STEPBible |

Sono tutti di pubblico dominio o con licenza aperta, tranne alcune traduzioni di Sefaria, le glosse di SEDRA, il dizionario di Jastrow e il Textus Receptus, che sono solo per uso non commerciale, e la Modern King James Version, che è protetta da diritti d'autore. Lo studio personale va bene.

## Moduli gratuiti che vale la pena avere

Questi sono di pubblico dominio. Quelli segnati con e-Sword vengono dalla finestra Download di e-Sword X; gli altri sono su [Bible Support](https://www.biblesupport.com) (registrazione gratuita).

**Bibbie**

- Greek NT INT+ (e-Sword): il miglior strumento singolo per il greco dietro la KJV e le versioni moderne.
- Greek NT TR+ e WH+ (e-Sword): altri due testi greci con numeri di Strong e grammatica.
- Greek OT+ e Hebrew OT+ (e-Sword): l'Antico Testamento in greco e in ebraico, con numeri di Strong.

**Commenti**

- Vincent's Word Studies (e-Sword): note sulle parole greche, versetto per versetto. Robertson's Word Pictures (e-Sword) è simile, ma non tutto di pubblico dominio: i suoi ultimi due volumi sono protetti da diritti d'autore negli Stati Uniti fino al 2028 e al 2029.
- The Cambridge Bible, la Companion Bible di Bullinger e le Expositions di MacLaren (e-Sword); Lange e Meyer (Bible Support).

**Libri e meditazioni**

- I Padri ante-niceni, l'Istituzione di Calvino e la History of the Christian Church di Schaff (e-Sword).
- Faith's Checkbook di Spurgeon e i suoi sermoni (Bible Support).

- Scarica ogni modulo da te: i moduli di e-Sword non possono essere ceduti ad altri, quindi non copiare quelli di qualcun altro.
- Per le opere protette da diritti d'autore, come le traduzioni e i commenti moderni, [eStudySource](https://estudysource.com/) vende moduli con licenza e di alta qualità.
- Un libro che esiste solo come EPUB o testo semplice va prima convertito in `.refi`.

## Grazie a e-Sword

Rick Meyers offre gratuitamente e-Sword dal 2000, e ha messo la Parola di Dio, con una vita intera di commenti, dizionari e lessici, nelle mani di milioni di persone. Questa app legge i formati di e-Sword X e, se hai e-Sword X, la sua libreria. Lo deve al suo lavoro. Grazie, Rick.

- e-Sword è gratuito, ma non spetta a noi condividerlo. La sua licenza non permette di cedere i suoi moduli ad altri, quindi l'app non li copia mai, e nulla di e-Sword è integrato in essa.
- Per sostenere il suo lavoro, vedi [e-sword.net](https://www.e-sword.net/support.html).
