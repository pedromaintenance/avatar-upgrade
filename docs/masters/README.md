# Mestres de Estudo — contrato do catálogo v1

O catálogo público de estudo não tem respostas pessoais, notas do diário ou informações de saúde. Cada trilha está em um arquivo JSON cujo nome é seu identificador. Para criar uma nova trilha pelo ChatGPT, use [Principia Discordia](principia-discordia.json) como exemplo.

## Campos

- `schemaVersion`: 1; `id`: slug estável e único; `revision`: número inteiro crescente quando as tarefas mudarem.
- `master`, `title`, `missionPrefix`, `description`: texto de apresentação.
- `edition`, `source`: edição e endereço HTTPS do índice/fonte identificada.
- `attribute`: um dos seis IDs fixos (FOR, DES, CON, INT, SAB, CAR).
- `practiceLabel`, `practiceDomain`: nome da atividade prática; study, magic ou care. O motor de treinamento físico permanece separado.
- `topics`: módulos em ordem topológica; cada módulo tem `id`, `title`, `summary`, `requires` (IDs anteriores), `skills` (IDs existentes no catálogo de habilidades) e `sources` (1–8 links HTTPS com título).
- `read`, `check`, `apply`, `practice`: tarefas originais, em texto simples, com ação concreta e critério de conclusão. Referências devem permitir conferir conceitos, não copiar capítulos completos nem exigir que o jogador invente a tarefa. A prática deve ser apropriada ao domínio, opcional e sem recompensa por riscos.

No formulário, o jogador distingue ainda não estudado, lido, compreendido, estudado/aplicado ou deixado de fora. O motor seleciona leitura/revisão/aplicação e, se autorizado pelo modo, prática. Pré-requisitos são satisfeitos por módulos declarados já aplicados ou incluídos antes no mesmo percurso. As respostas não concedem XP. A instalação gera missões editáveis e uma campanha fechada sem iniciar/agenda automática.

## Gerar e auditar

1. Adicione um JSON versionado ao diretório `docs/masters/`. O nome deve corresponder ao ID da trilha.
2. Confira todas as fontes; se houver capítulos de edição diferente, registre essa diferença.
3. Execute `node scripts/build-study-catalog.js`. O script valida campos, ordem de dependências, IDs e forma das URLs e regenera `apps-script/StudyCatalog.gs`; presença de URL não é verificação factual ou de disponibilidade.
4. Execute `node scripts/build-study-catalog.js --check` e `node tests/study-masters.test.js`. Para novas trilhas, estenda os testes de cobertura e limites de snapshot (45 mil caracteres por célula); subdivida catálogos muito grandes.
5. Atualize a lista de catálogos públicos da Oficina/Pages, se necessário, e faça a implantação do Apps Script. O primeiro painel público visualiza o piloto Principia.
6. Nova revisão cria IDs separados, nunca sobrescreve XP/instâncias anteriores. Perfis são salvos em `PerfisMestres` por personagem e trilha; o acesso é restrito no app, mas quem tiver acesso direto à planilha consegue ver suas linhas.

O projeto ainda não importa novos catálogos automaticamente pelo formulário nem migrou o Mestre de Treino para este contrato. Essas são etapas posteriores do roadmap.
