<!-- source: ask.md 3b954779c694 -->

# Spyrja

Spyrja svarar spurningum um hvað sem þú ert að skoða: ritningarkafla, orð, leitarniðurstöður, dagbókarfærslu eða bók. Það svarar út frá þínum eigin skýringarritum, orðasöfnum og orðabókum, og nefnir heimildir sínar. Það svarar út frá hvítasunnuskilningi á sögulegri kristinni trú og lýsir öðrum skoðunum af sanngirni.

- Spjall helst á tölvunni þinni: finndu það undir **Nýlegt** á hvaða Spyrja-spjaldi sem er. Þegar þú opnar eitt ferðu aftur þangað sem það hófst.
- **Bæta í dagbók**, undir svari, vistar það sem nýja dagbókarfærslu.
- Eftir hvert svar stingur spurningareiturinn upp á næstu spurningu með gráu; → eða Tab skrifar hana inn. Slökktu á því í Stillingar › Gervigreindaraðstoð › **Mæla með næstu spurningu**.
- Spyrja þekkir líka þennan leiðarvísi, svo þú getur spurt hvernig eigi að gera eitthvað í forritinu („hvernig fel ég auðkenningarnar mínar?“).

<!-- github -->
**Efni:** [Claude Code, Codex, Antigravity eða Copilot](#claude-code-codex-antigravity-or-copilot) · [Svör úr safninu þínu](#answers-from-your-library) · [Hvað er sent](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity eða Copilot

Spyrja keyrir gervigreindartól sem þú hefur þegar sett upp og skráð þig inn í á þessari tölvu, svo það notar þinn eigin aðgang:

- **Claude Code**: Claude Opus, Sonnet og Haiku, hvert það nýjasta af sinni gerð (nýtt Sonnet birtist án uppfærslu á forritinu).
- **Codex**: líkönin sem Codex-aðgangurinn þinn býður.
- **Antigravity**: líkönin sem Google-aðgangurinn þinn býður, eins og Gemini.
- **GitHub Copilot**: hvaða líkan sem áskriftin þín leyfir.

Veldu líkan úr valmyndinni á hvaða Spyrja-spjaldi sem er; það verður sjálfgefið. Stillingar › Gervigreindaraðstoð sýnir hvaða tól fundust.

**Ef ekkert tól er uppsett er Spyrja falið.** Settu eitt upp og skráðu þig inn<!-- mac --> (keyrðu Codex eða Antigravity einu sinni í Terminal)<!-- /mac -->, opnaðu síðan Stillingar, og Spyrja birtist.

<!-- windows -->
Í Windows skaltu setja hvert tól upp í þeim Windows-notandaaðgangi sem þú notar forritið í: tól og innskráning þess tilheyra einum aðgangi.

| Tól | Settu það upp með |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` í PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` í PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Skráðu þig síðan inn: `claude`, `agy`, `codex login` eða `copilot` (skrifaðu `/login`). Útstöð sem var opnuð fyrir uppsetninguna finnur tólið ef til vill ekki: skráðu þig út úr Windows og inn aftur.
<!-- /windows -->

## Svör úr safninu þínu

Við spurningu um ritningarkafla lætur forritið aðstoðina fá efni safnsins þíns um hann: skýringarrit, kaflann í hverri Biblíu, færslur úr orðasöfnum, orðabækur, frávik frá KJV, og uppflettirit sem vitna í versin.

- Aðstoðin ákveður hvað hún þarf. Stuttri spurningu er svarað strax; „hvernig greinir skýrendur á?“ fær hana til að lesa þá og bera saman.
- Henni er sagt að nefna heimildina fyrir hverju atriði, og að segja frá þegar safnið þitt hefur ekkert.
- **Taka dagbókina mína með** (Stillingar › Gervigreindaraðstoð, slökkt í fyrstu) bætir við færslunum þínum um kaflann.
- Slökktu á **Leita í safninu mínu** (Stillingar › Gervigreindaraðstoð) til að gefa henni aðeins texta kaflans.

Bækur og hugvekjur virka á sama hátt: aðstoðin getur leitað í allri bókinni.

## Hvað er sent

Fyrsta spurningin fer með því sem þú ert að skoða, eins og ritningarkaflanum eða opinni dagbókarfærslu. Eftir það er aðeins sent það sem aðstoðin velur að lesa.

- **Leyfður texti**: slökktu á honum í Stillingar › Gervigreindaraðstoð og enginn texti úr höfundarréttarvarinni einingu er sendur. Biblíu með leyfi er skipt út fyrir Biblíu í almenningseign, og skýringarritum, orðabókum og bókum með leyfi er sleppt.
- Hvert gervigreindartól fær aðeins að lesa og leita. Ekkert þeirra getur breytt skrám.
- Hvert tól geymir sinn eigin feril yfir spurningar þínar, eins og þegar þú notar það sjálf(ur).
