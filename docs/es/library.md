<!-- source: library.md 2644b0a6e226 -->

# Biblioteca

<!-- mac -->
En un Mac, la app lee Biblias y libros de tres sitios, y nunca los modifica:

| Carpeta | Qué contiene |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Tu carpeta de módulos: lo que copies en ella y los módulos que crees |
| Dentro de la app | Los módulos integrados (abajo) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | La biblioteca de e-Sword X, si tienes e-Sword X |

- Cuando más de uno tiene un módulo, se usa el primero de esta lista, salvo que elijas la copia de e-Sword X en **También en e-Sword X**.
- e-Sword X no es necesario. Sin él, esa carpeta se omite.
- Para dejar fuera la biblioteca de e-Sword X, desactiva **Leer e-Sword X** en la pantalla Biblioteca.
<!-- /mac -->

<!-- windows -->
En Windows, la app lee Biblias y libros de dos sitios, y nunca los modifica:

| Carpeta | Qué contiene |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Tu carpeta de módulos: lo que copies en ella y los módulos que crees |
| Dentro de la app | Los módulos integrados (abajo) |

Cuando ambos tienen un módulo, se usa la copia de tu carpeta de módulos.
<!-- /windows -->

<!-- github -->
**Contenido:** [La pantalla Biblioteca](#the-library-screen) · [Módulos integrados](#built-in-modules) · [Formatos](#formats) · [Añadir módulos](#adding-modules) · [Crear módulos](#building-modules) · [Módulos gratuitos que vale la pena tener](#free-modules-worth-having) · [Gracias a e-Sword](#thanks-to-e-sword)
<!-- /github -->

## La pantalla Biblioteca

- Enumera todos los módulos, con su tamaño y sus funciones. El ⓘ junto a uno muestra su descripción, sus condiciones (dominio público, licencia abierta, uso no comercial o personal) y de qué carpeta procede. Los módulos que crea la app también tienen una breve historia del trabajo.
- **En el selector** elige qué Biblias aparecen en el menú de Biblias. El menú las agrupa por idioma: primero el inglés, luego otros idiomas y después los idiomas originales.
- Fija la Biblia predeterminada y el orden de los [comentarios](app:library#commentaries) y los [diccionarios](app:library#dictionaries).
- **Volver a escanear** detecta los módulos añadidos desde que se inició la app.
- **Mostrar en <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) o en el <!-- /github --><!-- windows -->Explorador de archivos<!-- /windows --><!-- github --> (Windows)<!-- /github -->** abre tu carpeta de módulos.
<!-- mac -->
- **Leer e-Sword X** activa o desactiva la biblioteca de e-Sword X.
- [También en e-Sword X](app:library#copies) enumera los módulos que tienen tanto la app como e-Sword X, y qué copia se lee de cada uno. La copia propia de la app es la predeterminada. El ⓘ junto a cada opción la explica.
<!-- /mac -->

## Módulos integrados

La app trae estos, así que funciona sin instalar nada más. Todos son de dominio público, salvo que la tabla indique lo contrario. El ⓘ de cada módulo muestra sus créditos.

| Módulo | Procedencia |
|---|---|
| King James Version (KJV), con las palabras de Cristo en rojo | eBible.org y CrossWire |
| King James Version con números de Strong (KJV+) | eBible.org y CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Contada a partir de la KJV+ |
| Treasury of Scripture Knowledge (TSK), las referencias cruzadas | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, de la Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, de la Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), con las palabras de Cristo en rojo | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| La Septuaginta inglesa de Brenton (1844), con los apócrifos | eBible.org |
| La Septuaginta griega de Brenton (1844), con los apócrifos | eBible.org |
| La Biblia de Tyndale (1526–1534) | CrossWire, de Wikisource |
| Biblia de Ginebra (1599) | CrossWire |
| Biblia Douay-Rheims (revisión de Challoner) | CrossWire |
| Vulgata latina (Clementina, 1592) | Clementine Vulgate Project |
| Nuevo Testamento de la Peshitta siríaca (1905) | CrossWire |
| Las traducciones inglesas de Murdock y Etheridge del Nuevo Testamento de la Peshitta | CrossWire |
| La Biblia hebrea de Ginsburg (1894), y Ginsburg+ palabra por palabra | Proyecto Ginsburg Hebrew Bible (Apache-2.0 y GPL-3.0); el inglés de Ginsburg+, de WLC+ |
| Miqra según la Masorá (MAM): el Antiguo Testamento hebreo del Códice de Alepo, y MAM+ palabra por palabra | Wikisource en hebreo (CC BY-SA); el inglés de MAM+, de WLC+ |
| Targum (arameo): Onkelos sobre la Torá, Jonatán sobre los Profetas, los Targumes de los Escritos | Sefaria: el Onkelos de Torat Emet, las Mikraot Gedolot, las Crónicas de Wikisource |
| Targum Pseudo-Jonatán (arameo) | Sefaria, de Torat Emet |
| Targum Pseudo-Jonatán (inglés): la traducción de Etheridge (1862) | Sefaria; un versículo de su Community Translation (CC0) |
| Targum+ y Ps-Jon+: el Targum arameo y el Targum Pseudo-Jonatán palabra por palabra, con números de Strong e inglés. **Solo uso no comercial** (CC BY-NC) | El inglés y los números, de WLC+ (STEPBible, CC BY) donde una palabra se empareja con el hebreo; si no, del diccionario de Jastrow (digitalización de Sefaria, CC BY-NC) |
| LXX-Brenton+: la Septuaginta griega palabra por palabra, con los apócrifos, números de Strong e inglés | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: la Vulgata Clementina palabra por palabra, con números de Strong e inglés. **Solo uso no comercial** (CC BY-NC-SA) | El etiquetador de Stanza, entrenado con el treebank PROIEL (CC BY-NC-SA); WORDS de Whitaker; los números, de WLC+, Byz+ y LXX-Brenton+ |
| Peshitta+: la Peshitta siríaca palabra por palabra, con su inglés y sus números de Strong tomados del griego | Byz+ y STEPBible (CC BY), las traducciones de Murdock y Etheridge |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson y Pierpont |
| Byz+: el Nuevo Testamento griego bizantino palabra por palabra | Robinson y Pierpont; el inglés, de STEPBible (CC BY) |
| El Códice de Leningrado de Westminster (WLC), el Antiguo Testamento hebreo, y WLC+ palabra por palabra | Open Scriptures; el inglés de WLC+, de STEPBible (CC BY) |
| Webster's Bible con números de Strong (Webster+) | eBible.org; los números, trasladados desde la KJV+ |
| Berean Standard Bible (BSB), con las palabras de Cristo en rojo | berean.bible |
| Berean Standard Bible con números de Strong (BSB+) | berean.bible, de sus tablas de traducción |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, de la Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, de Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, de Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, de Wikisource |
| Spurgeon's Treasury of David (los Salmos) | CrossWire, del Spurgeon Archive |
| OpenBible.info Cross-References, los enlaces que los lectores han votado como útiles | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, de la Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, de la Christian Classics Ethereal Library |
| Bible Places: dónde está cada lugar y los versículos que lo nombran | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, edición de Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), íntegro | Edición de Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, de la Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: quince mapas, desde los patriarcas, el Éxodo y las tribus, pasando por el reino de David, los reinos divididos y los imperios asirio, babilónico y persa, hasta la tierra y el ministerio de Jesús, los viajes de Pablo, las siete iglesias y el Imperio romano, con planos de Jerusalén en el Antiguo Testamento y en los días de Jesús | Dibujados para la app, a partir de OpenBible.info (CC BY), el relieve de la NASA y el USGS y Natural Earth |
| The Works of Flavius Josephus (traducción de Whiston): su Vida, las Antigüedades, las Guerras de los judíos, Contra Apión | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah, de Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (edición de Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress, de Bunyan, las dos partes | Christian Classics Ethereal Library |
| The Practice of the Presence of God, del hermano Lorenzo | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) y Rightly Dividing the Word (1921), de Clarence Larkin, con sus gráficos como imágenes | Los escaneos de los libros impresos del Internet Archive |
| E. M. Bounds sobre la oración: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity y The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps (1896), de Sheldon | Christian Classics Ethereal Library |
| Systematic Theology (1907), de Strong, los tres volúmenes | Project Gutenberg |

<!-- mac -->
Si e-Sword X también tiene uno de estos, puedes leer su copia en su lugar: elige **e-Sword X** junto a él en [También en e-Sword X](app:library#copies), en la pantalla Biblioteca. Esa lista solo aparece mientras **Leer e-Sword X** está activado.
<!-- /mac -->

## Formatos

La app lee los formatos de e-Sword X para Mac:

| Extensión | Qué es |
|---|---|
| `.bbli` | Biblias |
| `.cmti` | Comentarios |
| `.dcti` | Diccionarios |
| `.lexi` | Léxicos |
| `.refi` | Libros de referencia, y mapas y cronologías |
| `.devi` | Devocionales |

La pantalla Biblioteca da a los mapas y las cronologías una tarjeta propia, y también a los tratados del Talmud.

No lee los formatos de e-Sword para Windows (`.bblx`, `.cmtx`, etc.), EPUB ni módulos SWORD. Cuando un módulo existe en ambos formatos, consigue el de Mac, también en Windows: e-Sword para Windows cifra el texto de sus módulos, así que la app no puede leerlo.

## Añadir módulos

<!-- mac -->
- **Desde e-Sword**: descárgalos en la ventana Download de e-Sword X. Van a su biblioteca, que la app lee.
<!-- /mac -->
- **Desde otros sitios**: copia el archivo en tu carpeta de módulos (no en una subcarpeta). **Mostrar en <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) o en el <!-- /github --><!-- windows -->Explorador de archivos<!-- /windows --><!-- github --> (Windows)<!-- /github -->**, en la pantalla Biblioteca, la abre.

Después pulsa **Volver a escanear**.

En un teléfono o tableta, abre ☰ › Biblioteca:

- **Para descargar** enumera más módulos: toca el botón de descarga junto a uno.
- **Añadir desde Archivos** añade un archivo de módulo que tengas en el dispositivo.
- La papelera junto a un módulo que descargaste o añadiste lo quita.

## Crear módulos

Algunos textos no son descargas de e-Sword. Unos scripts del código fuente de la app (no de la propia app) los crean a partir de fuentes gratuitas. Necesitan Python 3, en un Mac o en Windows. Pon un módulo creado en tu carpeta de módulos y aparecerá tras **Volver a escanear**. Sus versículos están numerados como los de la KJV, así que se alinean junto a ella en Comparar.

| Texto | Procedencia |
|---|---|
| Targum (inglés), el Talmud de Babilonia. El Targum arameo y el Pseudo-Jonatán están integrados; créalos solo si prefieres el texto combinado de Sefaria | Sefaria |
| El Nuevo Testamento griego de Beza (1598), y Beza 1598+ palabra por palabra | textus-receptus.com, STEPBible |
| Latin+, la Vulgata de Jerónimo palabra por palabra, con números de Strong (necesita la Latin Vulgate de e-Sword) | Stanza, WORDS de Whitaker, STEPBible |
| Targum+ y Ps-Jon+, palabra por palabra. Ambos están integrados; créalos solo si los prefieres a partir del texto combinado de Sefaria | Sefaria, Jastrow |
| Peshitta SEDRA: la Peshitta palabra por palabra, con las glosas y la gramática siríacas de SEDRA | ETCBC, SEDRA |
| El Nuevo Testamento de Reims (1582), leído del libro escaneado | Internet Archive |
| El Textus Receptus de Stephanus (1550), TR 1550+ palabra por palabra, y la Modern King James Version de Green en su texto de 1993, como MKJV 1993 (la MKJV de e-Sword es su revisión de 1998); cada uno tiene sus propias diferencias con la KJV | CrossWire, STEPBible |

Todos son de dominio público o con licencia abierta, salvo algunas traducciones de Sefaria, las glosas de SEDRA, el diccionario de Jastrow y el Textus Receptus, que son solo para uso no comercial, y la Modern King James Version, que tiene derechos de autor. El estudio personal está permitido.

## Módulos gratuitos que vale la pena tener

Estos son de dominio público. Los marcados con e-Sword vienen de la ventana Download de e-Sword X; el resto están en [Bible Support](https://www.biblesupport.com) (registro gratuito).

**Biblias**

- Greek NT INT+ (e-Sword): la mejor herramienta para ver el griego que hay detrás de la KJV y de las versiones modernas.
- Greek NT TR+ y WH+ (e-Sword): dos textos griegos más con números de Strong y gramática.
- Greek OT+ y Hebrew OT+ (e-Sword): el Antiguo Testamento en griego y hebreo, con números de Strong.

**Comentarios**

- Vincent's Word Studies (e-Sword): notas sobre las palabras griegas, versículo por versículo. Robertson's Word Pictures (e-Sword) es parecido, pero no todo es de dominio público: sus dos últimos volúmenes tienen derechos de autor en EE. UU. hasta 2028 y 2029.
- The Cambridge Bible, la Companion Bible de Bullinger y las Expositions de MacLaren (e-Sword); Lange y Meyer (Bible Support).

**Libros y devocionales**

- Los Padres antenicenos (Ante-Nicene Fathers), la Institución de Calvino y la History of the Christian Church de Schaff (e-Sword).
- Faith's Checkbook de Spurgeon y sus sermones (Bible Support).

- Descarga cada módulo tú mismo: los módulos de e-Sword no se pueden redistribuir, así que no copies los de otra persona.
- Para obras con derechos de autor, como traducciones y comentarios modernos, [eStudySource](https://estudysource.com/) vende módulos con licencia y de gran calidad.
- Un libro que solo existe en EPUB o en texto plano debe convertirse antes a `.refi`.

## Gracias a e-Sword

Rick Meyers ha regalado e-Sword desde el año 2000, y ha puesto la Palabra de Dios, con toda una vida de comentarios, diccionarios y léxicos, en manos de millones de personas. Esta app lee los formatos de e-Sword X y, si tienes e-Sword X, su biblioteca. Se lo debe a su trabajo. Gracias, Rick.

- e-Sword es gratuito, pero no nos corresponde a nosotros compartirlo. Su licencia no permite redistribuir sus módulos, así que la app nunca los copia y no lleva integrado nada de e-Sword.
- Para apoyar su trabajo, visita [e-sword.net](https://www.e-sword.net/support.html).
