<!-- source: ask.md b55cf8f8e1c6 -->

# Küsi

Küsi vastab küsimustele selle kohta, mida parasjagu vaatad: kirjakoht, sõna, otsingutulemused, päevikukirje või raamat. See vastab sinu enda kommentaaride, leksikonide ja sõnaraamatute põhjal ning nimetab oma allikad. See vastab ajaloolise kristliku usu nelipühi arusaama põhjal ja kirjeldab teisi vaateid ausalt.

- Vestlused jäävad sinu arvutisse: leiad need igalt Küsi paneelilt pealkirja **Hiljutised** alt. Ühe avamine viib sind tagasi sinna, kus see algas.
- Vastuse all olev **Lisa päevikusse** salvestab selle uue päevikukirjena.
- Pärast iga vastust pakub küsimusekast halli tekstina järgmist küsimust; → või Tab kirjutab selle sisse. Lülita see välja jaotises Seaded › Tehisintellekti assistent › **Paku järgmist küsimust**.
- Küsi tunneb ka seda juhendit, nii et võid küsida, kuidas rakenduses midagi teha („kuidas ma oma esiletõstmised peidan?“).

<!-- github -->
**Sisukord:** [Claude Code, Codex, Antigravity või Copilot](#claude-code-codex-antigravity-or-copilot) · [Vastused sinu kogust](#answers-from-your-library) · [Mida saadetakse](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity või Copilot

Küsi käitab tehisintellekti tööriista, mis on sul selles arvutis juba paigaldatud ja sisse logitud, nii et see kasutab sinu enda kontot:

- **Claude Code**: Claude Opus, Sonnet ja Haiku, igaüks oma liigi uusim (uus Sonnet ilmub ilma rakenduse uuenduseta).
- **Codex**: mudelid, mida sinu Codexi konto pakub.
- **Antigravity**: mudelid, mida sinu Google'i konto pakub, näiteks Gemini.
- **GitHub Copilot**: mis tahes mudel, mida sinu pakett lubab.

Vali mudel igal Küsi paneelil olevast menüüst; sellest saab vaikimisi mudel. Seaded › Tehisintellekti assistent näitab, millised tööriistad leiti.

**Kui ühtegi tööriista pole paigaldatud, on Küsi peidetud.** Paigalda üks ja logi sisse<!-- mac --> (käivita Codex või Antigravity korra Terminalis)<!-- /mac -->, seejärel ava Seaded ja Küsi ilmub nähtavale.

<!-- windows -->
Windowsis paigalda iga tööriist sellele Windowsi kontole, millel rakendust kasutad: tööriist ja selle sisselogimine kuuluvad ühele kontole.

| Tööriist | Paigalda käsuga |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` PowerShellis |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` PowerShellis |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Seejärel logi sisse: `claude`, `agy`, `codex login` või `copilot` (kirjuta `/login`). Enne paigaldamist avatud terminal ei pruugi tööriista leida: logi Windowsist välja ja uuesti sisse.
<!-- /windows -->

## Vastused sinu kogust

Kirjakoha kohta käiva küsimuse puhul annab rakendus assistendile sinu kogu materjali selle kohta: kommentaarid, kirjakoha igas Piiblis, leksikonikirjed, sõnaraamatud, erinevused KJV-st ja teatmeteosed, mis salme tsiteerivad.

- Assistent otsustab, mida tal vaja on. Lihtsale küsimusele vastatakse kohe; „kuidas kommentaatorid erinevad?“ paneb ta neid lugema ja võrdlema.
- Talle öeldakse, et ta nimetaks iga punkti allika ja ütleks, kui sinu kogus midagi pole.
- **Kaasa mu päevik** (Seaded › Tehisintellekti assistent, alguses väljas) lisab sinu kirjed selle kirjakoha kohta.
- Lülita välja **Otsi mu kogust** (Seaded › Tehisintellekti assistent), et anda talle ainult kirjakoha tekst.

Raamatud ja mõtisklused töötavad samamoodi: assistent saab otsida kogu raamatust.

## Mida saadetakse

Esimene küsimus saadetakse koos sellega, mida vaatad, näiteks kirjakoha või avatud päevikukirjega. Pärast seda saadetakse ainult see, mida assistent otsustab lugeda.

- **Litsentsitud tekst**: lülita see välja jaotises Seaded › Tehisintellekti assistent ja ühegi autoriõigusega kaitstud mooduli teksti ei saadeta. Litsentsitud Piibel vahetatakse avaliku omandi Piibli vastu ning litsentsitud kommentaarid, sõnaraamatud ja raamatud jäetakse välja.
- Igal tehisintellekti tööriistal on lubatud ainult lugeda ja otsida. Ükski neist ei saa faile muuta.
- Iga tööriist hoiab sinu küsimuste ajalugu ise, nagu ka siis, kui seda ise kasutad.
