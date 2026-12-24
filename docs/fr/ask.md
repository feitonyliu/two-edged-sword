<!-- source: ask.md b55cf8f8e1c6 -->

# Demander

Demander répond aux questions sur ce que vous regardez : un passage, un mot, des résultats de recherche, une entrée de journal ou un livre. L'assistant répond à partir de vos propres commentaires, lexiques et dictionnaires, et cite ses sources. Il répond selon une compréhension pentecôtiste de la foi chrétienne historique et présente les autres points de vue avec équité.

- Les conversations restent sur votre ordinateur : retrouvez-les sous **Récents** dans n'importe quel panneau Demander. En ouvrir une vous ramène là où elle a commencé.
- **Ajouter au journal**, sous une réponse, l'enregistre comme nouvelle entrée de journal.
- Après chaque réponse, le champ de question suggère une question suivante en gris ; → ou Tab la saisit. Désactivez cela dans Réglages › Assistant IA › **Suggérer une question suivante**.
- Demander connaît aussi ce guide : vous pouvez donc demander comment faire quelque chose dans l'application (« comment masquer mes surlignages ? »).

<!-- github -->
**Sommaire :** [Claude Code, Codex, Antigravity ou Copilot](#claude-code-codex-antigravity-or-copilot) · [Des réponses tirées de votre bibliothèque](#answers-from-your-library) · [Ce qui est envoyé](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity ou Copilot

Demander utilise un outil d'IA que vous avez déjà installé et connecté sur cet ordinateur, si bien qu'il utilise votre propre compte :

- **Claude Code** : Claude Opus, Sonnet et Haiku, chacun dans sa version la plus récente (un nouveau Sonnet apparaît sans mise à jour de l'application).
- **Codex** : les modèles que propose votre compte Codex.
- **Antigravity** : les modèles que propose votre compte Google, comme Gemini.
- **GitHub Copilot** : le modèle que permet votre abonnement.

Choisissez un modèle dans le menu de n'importe quel panneau Demander ; il devient le modèle par défaut. Réglages › Assistant IA indique quels outils ont été trouvés.

**Si aucun outil n'est installé, Demander est masqué.** Installez-en un et connectez-vous<!-- mac --> (lancez Codex ou Antigravity une fois dans le Terminal)<!-- /mac -->, puis ouvrez les Réglages, et Demander apparaît.

<!-- windows -->
Sous Windows, installez chaque outil dans le compte Windows avec lequel vous utilisez l'application : un outil et sa connexion appartiennent à un seul compte.

| Outil | Installation |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` dans PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` dans PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Connectez-vous ensuite : `claude`, `agy`, `codex login` ou `copilot` (tapez `/login`). Un terminal ouvert avant l'installation peut ne pas trouver l'outil : déconnectez-vous de Windows, puis reconnectez-vous.
<!-- /windows -->

## Des réponses tirées de votre bibliothèque

Pour une question sur un passage, l'application fournit à l'assistant ce que votre bibliothèque contient à son sujet : commentaires, le passage dans chaque Bible, articles de lexique, dictionnaires, différences avec la KJV, et ouvrages de référence qui citent les versets.

- L'assistant décide de ce dont il a besoin. Une question simple reçoit une réponse immédiate ; « en quoi les commentateurs divergent-ils ? » l'amène à les lire et à les comparer.
- Il a pour consigne de citer la source de chaque point, et de dire quand votre bibliothèque n'a rien.
- **Inclure mon journal** (Réglages › Assistant IA, désactivé au départ) ajoute vos entrées sur le passage.
- Désactivez **Rechercher dans ma bibliothèque** (Réglages › Assistant IA) pour ne lui donner que le texte du passage.

Les livres et les méditations fonctionnent de la même façon : l'assistant peut chercher dans tout le livre.

## Ce qui est envoyé

La première question part avec ce que vous regardez, comme le passage ou l'entrée de journal ouverte. Ensuite, seul ce que l'assistant choisit de lire est envoyé.

- **Texte sous licence** : désactivez-le dans Réglages › Assistant IA et aucun texte de module protégé par le droit d'auteur n'est envoyé. Une Bible sous licence est remplacée par une Bible du domaine public, et les commentaires, dictionnaires et livres sous licence sont laissés de côté.
- Chaque outil d'IA n'est autorisé qu'à lire et à chercher. Aucun ne peut modifier de fichiers.
- Chaque outil garde son propre historique de vos questions, comme lorsque vous l'utilisez vous-même.
