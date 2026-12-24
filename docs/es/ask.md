<!-- source: ask.md b55cf8f8e1c6 -->

# Preguntas

Preguntas responde preguntas sobre lo que estés mirando: un pasaje, una palabra, resultados de búsqueda, una entrada del diario o un libro. Responde a partir de tus propios comentarios, léxicos y diccionarios, y nombra sus fuentes. Responde desde una comprensión pentecostal de la fe cristiana histórica y describe otras posturas con justicia.

- Los chats se quedan en tu equipo: los encuentras en **Recientes** en cualquier panel de Preguntas. Al abrir uno vuelves a donde empezó.
- **Añadir al diario**, bajo una respuesta, la guarda como una entrada nueva del diario.
- Después de cada respuesta, el cuadro de pregunta sugiere una siguiente pregunta en gris; → o Tab la escribe. Desactívalo en Ajustes › Asistente de IA › **Sugerir una siguiente pregunta**.
- Preguntas también conoce esta guía, así que puedes preguntar cómo hacer algo en la app («¿cómo oculto mis resaltados?»).

<!-- github -->
**Contenido:** [Claude Code, Codex, Antigravity o Copilot](#claude-code-codex-antigravity-or-copilot) · [Respuestas a partir de tu biblioteca](#answers-from-your-library) · [Qué se envía](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity o Copilot

Preguntas ejecuta una herramienta de IA que ya tengas instalada y con la sesión iniciada en este equipo, así que usa tu propia cuenta:

- **Claude Code**: Claude Opus, Sonnet y Haiku, cada uno el más reciente de su tipo (un Sonnet nuevo aparece sin actualizar la app).
- **Codex**: los modelos que ofrece tu cuenta de Codex.
- **Antigravity**: los modelos que ofrece tu cuenta de Google, como Gemini.
- **GitHub Copilot**: el modelo que permita tu plan.

Elige un modelo en el menú de cualquier panel de Preguntas; se convierte en el predeterminado. Ajustes › Asistente de IA muestra qué herramientas se encontraron.

**Si no hay ninguna herramienta instalada, Preguntas se oculta.** Instala una e inicia sesión<!-- mac --> (ejecuta Codex o Antigravity una vez en Terminal)<!-- /mac -->; después abre Ajustes y aparece Preguntas.

<!-- windows -->
En Windows, instala cada herramienta en la cuenta de Windows con la que usas la app: una herramienta y su inicio de sesión pertenecen a una sola cuenta.

| Herramienta | Se instala con |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` en PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` en PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Después inicia sesión: `claude`, `agy`, `codex login` o `copilot` (escribe `/login`). Puede que un terminal abierto antes de la instalación no encuentre la herramienta: cierra la sesión de Windows y vuelve a iniciarla.
<!-- /windows -->

## Respuestas a partir de tu biblioteca

Para una pregunta sobre un pasaje, la app le da al asistente el material de tu biblioteca sobre él: comentarios, el pasaje en cada Biblia, entradas de léxico, diccionarios, diferencias con la KJV y libros de referencia que citan los versículos.

- El asistente decide qué necesita. Una pregunta rápida se responde al instante; «¿en qué difieren los comentaristas?» hace que los lea y los compare.
- Se le indica que nombre la fuente de cada punto y que diga cuándo tu biblioteca no tiene nada.
- **Incluir mi diario** (Ajustes › Asistente de IA, desactivado al principio) añade tus entradas sobre el pasaje.
- Desactiva **Buscar en mi biblioteca** (Ajustes › Asistente de IA) para darle solo el texto del pasaje.

Los libros y devocionales funcionan igual: el asistente puede buscar en todo el libro.

## Qué se envía

La primera pregunta va acompañada de lo que estés mirando, como el pasaje o la entrada del diario abierta. Después, solo se envía lo que el asistente decide leer.

- **Texto con licencia**: desactívalo en Ajustes › Asistente de IA y no se envía el texto de ningún módulo con derechos de autor. Una Biblia con licencia se sustituye por una de dominio público, y se omiten los comentarios, diccionarios y libros con licencia.
- Cada herramienta de IA solo puede leer y buscar. Ninguna puede modificar archivos.
- Cada herramienta guarda su propio historial de tus preguntas, igual que cuando la usas tú.
