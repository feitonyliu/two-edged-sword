<!-- source: library.md 2644b0a6e226 -->

# Bibliothèque

<!-- mac -->
Sur Mac, l'application lit les Bibles et les livres à trois endroits, et ne les modifie jamais :

| Dossier | Contenu |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Votre dossier de modules : ce que vous y copiez, et les modules que vous construisez |
| Dans l'application | Les modules intégrés (ci-dessous) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | La bibliothèque d'e-Sword X, si vous avez e-Sword X |

- Quand un module se trouve à plusieurs endroits, c'est le premier de cette liste qui est utilisé, sauf si vous choisissez l'exemplaire d'e-Sword X sous **Dans e-Sword X aussi**.
- e-Sword X n'est pas nécessaire. Sans lui, ce dossier est ignoré.
- Pour laisser de côté la bibliothèque d'e-Sword X, désactivez **Lire e-Sword X** sur l'écran Bibliothèque.
<!-- /mac -->

<!-- windows -->
Sous Windows, l'application lit les Bibles et les livres à deux endroits, et ne les modifie jamais :

| Dossier | Contenu |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Votre dossier de modules : ce que vous y copiez, et les modules que vous construisez |
| Dans l'application | Les modules intégrés (ci-dessous) |

Quand un module se trouve aux deux endroits, c'est l'exemplaire de votre dossier de modules qui est utilisé.
<!-- /windows -->

<!-- github -->
**Sommaire :** [L'écran Bibliothèque](#the-library-screen) · [Modules intégrés](#built-in-modules) · [Formats](#formats) · [Ajouter des modules](#adding-modules) · [Construire des modules](#building-modules) · [Modules gratuits qui valent la peine](#free-modules-worth-having) · [Merci à e-Sword](#thanks-to-e-sword)
<!-- /github -->

## L'écran Bibliothèque

- Il liste tous les modules, avec leur taille et leurs caractéristiques. Le ⓘ à côté de l'un d'eux affiche sa description, ses conditions (domaine public, licence ouverte, usage non commercial ou personnel) et le dossier d'où il vient. Les modules que l'application construit ont aussi un bref historique du travail.
- **Dans le sélecteur** choisit quelles Bibles apparaissent dans le menu des Bibles. Le menu les regroupe par langue : l'anglais d'abord, puis les autres langues, puis les langues originales.
- Définissez la Bible par défaut, et l'ordre des [commentaires](app:library#commentaries) et des [dictionnaires](app:library#dictionaries).
- **Réanalyser** prend en compte les modules ajoutés depuis le démarrage de l'application.
- **Afficher dans <!-- mac -->le Finder<!-- /mac --><!-- github --> (Mac) ou <!-- /github --><!-- windows -->l'Explorateur de fichiers<!-- /windows --><!-- github --> (Windows)<!-- /github -->** ouvre votre dossier de modules.
<!-- mac -->
- **Lire e-Sword X** active ou désactive la bibliothèque d'e-Sword X.
- [Dans e-Sword X aussi](app:library#copies) liste les modules que l'application et e-Sword X ont tous deux, et quel exemplaire est lu pour chacun. L'exemplaire de l'application est celui par défaut. Le ⓘ à côté de chaque choix l'explique.
<!-- /mac -->

## Modules intégrés

L'application est livrée avec ces modules : elle fonctionne donc sans rien installer d'autre. Tous sont dans le domaine public, sauf mention contraire dans le tableau. Le ⓘ de chaque module affiche ses crédits.

| Module | Provenance |
|---|---|
| King James Version (KJV), avec les paroles du Christ en rouge | eBible.org et CrossWire |
| King James Version avec numéros Strong's (KJV+) | eBible.org et CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Établie à partir de la KJV+ |
| Treasury of Scripture Knowledge (TSK), les références croisées | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, d'après la Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, d'après la Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), avec les paroles du Christ en rouge | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Septante anglaise de Brenton (1844), avec les Apocryphes | eBible.org |
| Septante grecque de Brenton (1844), avec les Apocryphes | eBible.org |
| Bible de Tyndale (1526–1534) | CrossWire, d'après Wikisource |
| Bible de Genève (1599) | CrossWire |
| Bible de Douay-Rheims (révision de Challoner) | CrossWire |
| Vulgate latine (clémentine, 1592) | Clementine Vulgate Project |
| Nouveau Testament de la Peshitta syriaque (1905) | CrossWire |
| Traductions anglaises du Nouveau Testament de la Peshitta par Murdock et par Etheridge | CrossWire |
| Bible hébraïque de Ginsburg (1894), et Ginsburg+ mot à mot | Projet Ginsburg Hebrew Bible (Apache-2.0 et GPL-3.0) ; l'anglais de Ginsburg+ vient de WLC+ |
| Miqra selon la Massore (MAM) : l'Ancien Testament hébreu du Codex d'Alep, et MAM+ mot à mot | Wikisource hébraïque (CC BY-SA) ; l'anglais de MAM+ vient de WLC+ |
| Targum (araméen) : Onkelos sur la Torah, Jonathan sur les Prophètes, les Targums des Écrits | Sefaria : l'Onkelos de Torat Emet, les Mikraot Gedolot, les Chroniques de Wikisource |
| Targum du Pseudo-Jonathan (araméen) | Sefaria, d'après Torat Emet |
| Targum du Pseudo-Jonathan (anglais) : traduction d'Etheridge (1862) | Sefaria ; un verset de sa Community Translation (CC0) |
| Targum+ et Ps-Jon+ : le Targum araméen et le Targum du Pseudo-Jonathan mot à mot, avec numéros Strong's et anglais. **Usage non commercial uniquement** (CC BY-NC) | Anglais et numéros de WLC+ (STEPBible, CC BY) quand un mot correspond à l'hébreu, sinon du dictionnaire de Jastrow (numérisation de Sefaria, CC BY-NC) |
| LXX-Brenton+ : la Septante grecque mot à mot, avec les Apocryphes, numéros Strong's et anglais | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+ : la Vulgate clémentine mot à mot, avec numéros Strong's et anglais. **Usage non commercial uniquement** (CC BY-NC-SA) | L'étiqueteur de Stanza, entraîné sur le treebank PROIEL (CC BY-NC-SA) ; Whitaker's WORDS ; numéros de WLC+, Byz+ et LXX-Brenton+ |
| Peshitta+ : la Peshitta syriaque mot à mot, son anglais et ses numéros Strong's tirés du grec | Byz+ et STEPBible (CC BY), traductions de Murdock et d'Etheridge |
| Greek NT : texte byzantin majoritaire (Byz, 2018) | Robinson et Pierpont |
| Byz+ : le Nouveau Testament grec byzantin mot à mot | Robinson et Pierpont ; anglais de STEPBible (CC BY) |
| Le Codex de Leningrad de Westminster (WLC), l'Ancien Testament hébreu, et WLC+ mot à mot | Open Scriptures ; l'anglais de WLC+ vient de STEPBible (CC BY) |
| Webster's Bible avec numéros Strong's (Webster+) | eBible.org ; numéros repris de la KJV+ |
| Berean Standard Bible (BSB), avec les paroles du Christ en rouge | berean.bible |
| Berean Standard Bible avec numéros Strong's (BSB+) | berean.bible, d'après ses tables de traduction |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, d'après la Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, d'après Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, d'après Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, d'après Wikisource |
| Spurgeon's Treasury of David (les Psaumes) | CrossWire, d'après la Spurgeon Archive |
| OpenBible.info Cross-References, les liens que les lecteurs ont jugés utiles | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, d'après la Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, d'après la Christian Classics Ethereal Library |
| Bible Places : l'emplacement de chaque lieu, et les versets qui le nomment | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, édition d'Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), version intégrale | Édition d'Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, d'après la Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps : quinze cartes, des patriarches, de l'Exode et des tribus au royaume de David, aux royaumes divisés et aux empires assyrien, babylonien et perse, jusqu'au pays et au ministère de Jésus, aux voyages de Paul, aux sept Églises et à l'Empire romain, avec des plans de Jérusalem dans l'Ancien Testament et au temps de Jésus | Dessinées pour l'application, d'après OpenBible.info (CC BY), le relief de la NASA et de l'USGS, et Natural Earth |
| Les œuvres de Flavius Josèphe (traduction de Whiston) : sa Vie, les Antiquités, la Guerre des Juifs, Contre Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah d'Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (édition de Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress de Bunyan, les deux parties | Christian Classics Ethereal Library |
| The Practice of the Presence of God de frère Laurent | Christian Classics Ethereal Library |
| De Clarence Larkin : Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) et Rightly Dividing the Word (1921), avec leurs graphiques sous forme d'images | Les numérisations des livres imprimés par l'Internet Archive |
| E. M. Bounds sur la prière : Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity et The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps de Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology de Strong (1907), les trois volumes | Project Gutenberg |

<!-- mac -->
Si e-Sword X a lui aussi l'un de ces modules, vous pouvez lire son exemplaire à la place : choisissez **e-Sword X** à côté de lui sous [Dans e-Sword X aussi](app:library#copies) sur l'écran Bibliothèque. Cette liste n'apparaît que lorsque **Lire e-Sword X** est activé.
<!-- /mac -->

## Formats

L'application lit les formats Mac d'e-Sword X :

| Extension | Contenu |
|---|---|
| `.bbli` | Bibles |
| `.cmti` | Commentaires |
| `.dcti` | Dictionnaires |
| `.lexi` | Lexiques |
| `.refi` | Ouvrages de référence, ainsi que cartes et chronologies |
| `.devi` | Méditations |

L'écran Bibliothèque donne aux cartes et aux chronologies une fiche à part, ainsi qu'aux traités du Talmud.

Elle ne lit pas les formats d'e-Sword pour Windows (`.bblx`, `.cmtx`, etc.), ni les modules EPUB ou SWORD. Quand un module existe dans les deux formats, prenez celui pour Mac, même sous Windows : e-Sword pour Windows chiffre le texte de ses modules, et l'application ne peut donc pas le lire.

## Ajouter des modules

<!-- mac -->
- **Depuis e-Sword** : téléchargez-les dans la fenêtre de téléchargement d'e-Sword X. Ils vont dans sa bibliothèque, que l'application lit.
<!-- /mac -->
- **D'ailleurs** : copiez le fichier dans votre dossier de modules (pas dans un sous-dossier). **Afficher dans <!-- mac -->le Finder<!-- /mac --><!-- github --> (Mac) ou <!-- /github --><!-- windows -->l'Explorateur de fichiers<!-- /windows --><!-- github --> (Windows)<!-- /github -->** sur l'écran Bibliothèque l'ouvre.

Appuyez ensuite sur **Réanalyser**.

Sur un téléphone ou une tablette, ouvrez ☰ › Bibliothèque :

- **À télécharger** liste d'autres modules : touchez le bouton de téléchargement à côté de l'un d'eux.
- **Ajouter depuis Fichiers** ajoute un fichier de module présent sur l'appareil.
- La corbeille à côté d'un module que vous avez téléchargé ou ajouté le supprime.

## Construire des modules

Certains textes ne se téléchargent pas dans e-Sword. Des scripts du code source de l'application (pas dans l'application elle-même) les construisent à partir de sources libres. Ils nécessitent Python 3, sur Mac ou sous Windows. Placez un module construit dans votre dossier de modules et il apparaît après **Réanalyser**. Leurs versets sont numérotés comme ceux de la KJV, si bien qu'ils s'alignent à côté d'elle dans Comparer.

| Texte | Provenance |
|---|---|
| Targum (anglais), le Talmud de Babylone. Le Targum araméen et le Pseudo-Jonathan sont intégrés ; ne les construisez que si vous voulez plutôt le texte fusionné de Sefaria | Sefaria |
| Le Nouveau Testament grec de Bèze (1598), et Beza 1598+ mot à mot | textus-receptus.com, STEPBible |
| Latin+, la Vulgate de Jérôme mot à mot, avec numéros Strong's (nécessite la Latin Vulgate d'e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ et Ps-Jon+, mot à mot. Tous deux sont intégrés ; ne les construisez que si vous les voulez plutôt à partir du texte fusionné de Sefaria | Sefaria, Jastrow |
| Peshitta SEDRA : la Peshitta mot à mot, avec les gloses syriaques et la grammaire de SEDRA | ETCBC, SEDRA |
| Le Nouveau Testament de Reims (1582), lu à partir du livre numérisé | Internet Archive |
| Le Textus Receptus de Stephanus (1550), TR 1550+ mot à mot, et la Modern King James Version de Green dans son texte de 1993, sous le nom MKJV 1993 (la MKJV d'e-Sword est sa révision de 1998) ; chacun a ses propres différences avec la KJV | CrossWire, STEPBible |

Tous sont dans le domaine public ou sous licence ouverte, sauf certaines traductions de Sefaria, les gloses de SEDRA, le dictionnaire de Jastrow et le Textus Receptus, réservés à un usage non commercial, et la Modern King James Version, protégée par le droit d'auteur. L'étude personnelle ne pose pas de problème.

## Modules gratuits qui valent la peine

Ils sont dans le domaine public. Ceux marqués e-Sword viennent de la fenêtre de téléchargement d'e-Sword X ; les autres sont sur [Bible Support](https://www.biblesupport.com) (inscription gratuite).

**Bibles**

- Greek NT INT+ (e-Sword) : le meilleur outil unique pour le grec qui se trouve derrière la KJV et les versions modernes.
- Greek NT TR+ et WH+ (e-Sword) : deux autres textes grecs avec numéros Strong's et grammaire.
- Greek OT+ et Hebrew OT+ (e-Sword) : l'Ancien Testament en grec et en hébreu, avec numéros Strong's.

**Commentaires**

- Vincent's Word Studies (e-Sword) : des notes sur les mots grecs, verset par verset. Robertson's Word Pictures (e-Sword) est semblable, mais pas entièrement dans le domaine public : ses deux derniers volumes sont protégés par le droit d'auteur aux États-Unis jusqu'en 2028 et 2029.
- La Cambridge Bible, la Companion Bible de Bullinger et les Expositions de MacLaren (e-Sword) ; Lange et Meyer (Bible Support).

**Livres et méditations**

- Les Pères anténicéens, l'Institution de Calvin et l'History of the Christian Church de Schaff (e-Sword).
- Faith's Checkbook de Spurgeon et ses sermons (Bible Support).

- Téléchargez chaque module vous-même : les modules d'e-Sword ne doivent pas être transmis, alors ne copiez pas ceux de quelqu'un d'autre.
- Pour les œuvres protégées par le droit d'auteur, comme les traductions et les commentaires modernes, [eStudySource](https://estudysource.com/) vend des modules sous licence de grande qualité.
- Un livre qui n'existe qu'en EPUB ou en texte brut doit d'abord être converti en `.refi`.

## Merci à e-Sword

Rick Meyers offre e-Sword gratuitement depuis 2000, et ce logiciel a mis la Parole de Dieu, avec toute une vie de commentaires, de dictionnaires et de lexiques, entre les mains de millions de personnes. Cette application lit les formats d'e-Sword X et, si vous avez e-Sword X, sa bibliothèque. Elle le doit à son travail. Merci, Rick.

- e-Sword est gratuit, mais il ne nous appartient pas de le partager. Sa licence ne permet pas de transmettre ses modules : l'application ne les copie donc jamais, et rien d'e-Sword n'y est intégré.
- Pour soutenir son travail, voir [e-sword.net](https://www.e-sword.net/support.html).
