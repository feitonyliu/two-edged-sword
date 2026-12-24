<!-- source: ask.md 3b954779c694 -->

# Perguntas

Perguntas responde a perguntas sobre o que você estiver vendo: uma passagem, uma palavra, resultados de pesquisa, uma entrada do diário ou um livro. Responde a partir dos seus próprios comentários, léxicos e dicionários, e cita as fontes. Responde a partir de uma compreensão pentecostal da fé cristã histórica e descreve outras posições com justiça.

- As conversas ficam no seu computador: encontre-as em **Recentes** em qualquer painel de Perguntas. Abrir uma leva você de volta ao lugar onde ela começou.
- **Adicionar ao diário**, sob uma resposta, a salva como uma nova entrada do diário.
- Depois de cada resposta, a caixa de pergunta sugere em cinza a próxima pergunta; → ou Tab a digita. Desative isso em Configurações › Assistente de IA › **Sugerir a próxima pergunta**.
- Perguntas também conhece este guia, então você pode perguntar como fazer algo no app (“como oculto meus destaques?”).

<!-- github -->
**Conteúdo:** [Claude Code, Codex, Antigravity ou Copilot](#claude-code-codex-antigravity-or-copilot) · [Respostas a partir da sua biblioteca](#answers-from-your-library) · [O que é enviado](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity ou Copilot

Perguntas usa uma ferramenta de IA que você já tem instalada e conectada neste computador, então usa a sua própria conta:

- **Claude Code**: Claude Opus, Sonnet e Haiku, cada um a versão mais nova do seu tipo (um novo Sonnet aparece sem atualizar o app).
- **Codex**: os modelos que a sua conta do Codex oferece.
- **Antigravity**: os modelos que a sua conta do Google oferece, como o Gemini.
- **GitHub Copilot**: o modelo que o seu plano permitir.

Escolha um modelo no menu de qualquer painel de Perguntas; ele vira o padrão. Configurações › Assistente de IA mostra quais ferramentas foram encontradas.

**Se nenhuma ferramenta estiver instalada, Perguntas fica oculto.** Instale uma e entre na conta<!-- mac --> (execute o Codex ou o Antigravity uma vez no Terminal)<!-- /mac -->, depois abra as Configurações, e Perguntas aparece.

<!-- windows -->
No Windows, instale cada ferramenta na conta do Windows em que você usa o app: uma ferramenta e o login dela pertencem a uma só conta.

| Ferramenta | Instale com |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` no PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` no PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Depois entre na conta: `claude`, `agy`, `codex login` ou `copilot` (digite `/login`). Um terminal aberto antes da instalação pode não encontrar a ferramenta: saia do Windows e entre de novo.
<!-- /windows -->

## Respostas a partir da sua biblioteca

Para uma pergunta sobre uma passagem, o app entrega ao assistente o material da sua biblioteca sobre ela: comentários, a passagem em cada Bíblia, verbetes de léxicos, dicionários, diferenças em relação à KJV e livros de referência que citam os versículos.

- O assistente decide do que precisa. Uma pergunta rápida é respondida na hora; “em que os comentaristas divergem?” o faz ler e compará-los.
- Ele é instruído a citar a fonte de cada ponto e a dizer quando a sua biblioteca não tem nada.
- **Incluir meu diário** (Configurações › Assistente de IA, desativado de início) acrescenta as suas entradas sobre a passagem.
- Desative **Pesquisar minha biblioteca** (Configurações › Assistente de IA) para dar a ele só o texto da passagem.

Livros e devocionais funcionam do mesmo jeito: o assistente pode pesquisar o livro inteiro.

## O que é enviado

A primeira pergunta vai com o que você estiver vendo, como a passagem ou a entrada do diário aberta. Depois disso, só é enviado o que o assistente decidir ler.

- **Texto licenciado**: desative-o em Configurações › Assistente de IA, e nenhum texto de módulo protegido por direitos autorais é enviado. Uma Bíblia licenciada é trocada por uma de domínio público, e comentários, dicionários e livros licenciados ficam de fora.
- Cada ferramenta de IA só tem permissão para ler e pesquisar. Nenhuma delas pode alterar arquivos.
- Cada ferramenta guarda o próprio histórico das suas perguntas, como faz quando você a usa diretamente.
