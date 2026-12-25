# Mestres de Estudo — contrato do catálogo v1

O catálogo público de estudo não tem respostas pessoais, notas do diário ou informações de saúde. Cada trilha está em um arquivo JSON cujo nome é seu identificador. Para criar uma nova trilha pelo ChatGPT, use [Principia Discordia](principia-discordia.json) como exemplo.

## Campos

- `schemaVersion`: 1; `id`: slug estável e único; `revision`: número inteiro crescente quando as tarefas mudarem.
- `master`, `title`, `missionPrefix`, `description`: texto de apresentação.
- `edition`, `source`: edição e endereço HTTPS do índice/fonte identificada.
- `attribute`: um dos seis IDs fixos (FOR, DES, CON, INT, SAB, CAR).
- `practiceLabel`, `practiceDomain`: nome da atividade prática; study, magic ou care. O motor de treinamento físico permanece separado.
- Opcionais: `series`, `chapter`, `previousTrack` para capítulos de uma obra (orientação entre campanhas, sem bloqueio); `referencesEveryTask` para anexar os links a todas as tarefas, mesmo em percursos de revisão.
- `topics`: módulos em ordem topológica; cada módulo tem `id`, `title`, `summary`, `requires` (IDs anteriores), `skills` (IDs existentes no catálogo de habilidades) e `sources` (1–8 links HTTPS com título).
- `read`, `check`, `apply`, `practice`: tarefas originais, em texto simples, com ação concreta e critério de conclusão. Referências devem permitir conferir conceitos, não copiar capítulos completos nem exigir que o jogador invente a tarefa. A prática deve ser apropriada ao domínio, opcional e sem recompensa por riscos.

No formulário, o jogador distingue ainda não estudado, lido, compreendido, estudado/aplicado ou deixado de fora. O motor seleciona leitura/revisão/aplicação e, se autorizado pelo modo, prática. Pré-requisitos são satisfeitos por módulos declarados já aplicados ou incluídos antes no mesmo percurso. As respostas não concedem XP. A instalação gera missões editáveis e uma campanha fechada sem iniciar/agenda automática.

## Gerar e auditar

1. Adicione um JSON versionado ao diretório `docs/masters/`. O nome deve corresponder ao ID da trilha.
2. Confira todas as fontes; se houver capítulos de edição diferente, registre essa diferença.
3. Execute `node scripts/build-study-catalog.js`. O script valida campos, ordem de dependências, IDs e forma das URLs e regenera `apps-script/StudyCatalog.gs` e `catalog-index.json`; presença de URL não é verificação factual ou de disponibilidade.
4. Execute `node scripts/build-study-catalog.js --check` e `node tests/study-masters.test.js`. Para novas trilhas, estenda os testes de cobertura e limites de snapshot (45 mil caracteres por célula); subdivida catálogos muito grandes.
5. O painel público usa o índice gerado automaticamente. Faça uma nova implantação do Apps Script.
6. Nova revisão cria IDs separados, nunca sobrescreve XP/instâncias anteriores. Perfis são salvos em `PerfisMestres` por personagem e trilha; o acesso é restrito no app, mas quem tiver acesso direto à planilha consegue ver suas linhas.

## Manual do Psiconauta

[Publicação original de Bluefluke, Fourth PDF Edition](https://www.deviantart.com/bluefluke/art/The-Psychonaut-Field-Manual-FOURTH-PDF-EDITION-530005584). Os 20 níveis são distribuídos nos quatro capítulos: [1 (1–5)](psiconauta-01.json), [2 (6–9)](psiconauta-02.json), [3 (10–14)](psiconauta-03.json), [4 (15–20)](psiconauta-04.json). A ordem entre campanhas é recomendada, não imposta. Cada jogador responde por nível e pode pular/revisar níveis declarados dominados. As páginas indicam o PDF inglês contando a capa como 1. Os exercícios são adaptações originais para estudo, arte, prática simbólica e reflexão; o manual e a tradução não são redistribuídos.

O projeto ainda não importa novos catálogos automaticamente pelo formulário nem migrou o Mestre de Treino para este contrato. Essas são etapas posteriores do roadmap.
