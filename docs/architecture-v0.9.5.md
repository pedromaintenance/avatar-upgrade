# Arquitetura e dados — AvatarUpgrade 0.9.5

## Fluxo

```text
GitHub Pages (portal PWA, conteúdo genérico)
  | busca config.json pela rede, abre URL /exec
  v
Apps Script HTML Service (Index.html, cliente autenticado)
  | google.script.run: chamadas assíncronas
  v
V8 (Code.gs, Fitness.gs, StudyMasters.gs, StudyCatalog.gs)
  | auth_ -> requireChar_ / ownership -> validação -> LockService
  v
Google Sheets privado (dados, catálogos, snapshots, eventos)
  + Calendar API v3 (calendário secundário por usuário, opcional)
  + MailApp e gatilhos instaláveis (notificações opcionais)
```

Sem servidor dedicado, banco externo, API paga de IA ou autenticação própria. A oficina pública não acessa a base. O HTML tem CSS/JS incorporados, SVG do avatar e marca E2. Chart.js é carregado de CDN com integridade; tabelas HTML são fallback. Mídias externas são carregadas por iniciativa do jogador. O portal utiliza manifesto, service worker e PNG 192/512, SVG e ícone maskable. O service worker tem escopo /app/, não intercepta recursos Google ou dados privados e não armazena config.json. A versão da cache do portal não é a versão do produto.

## Organização e responsabilidades

| Arquivo | Responsabilidade |
|---|---|
| Code.gs | Sementes, autorização, leitura/escrita, regras de progresso, social, biblioteca inicial, planejamento, notificações |
| Index.html | UI, navegação, formulários, dashboards, filtros locais, componentes desktop/mobile, renderização de gráficos |
| Fitness.gs | Catálogo, perfis, seleção de exercícios, variantes, pré-requisitos, prévia e criação |
| StudyMasters.gs | Validação de perfil, regras de trilha, prévia, criação de missões e campanhas, persistência |
| StudyCatalog.gs | Catálogo gerado a partir de JSON em docs/masters |
| appsscript.json | V8, America/Sao_Paulo, escopos e Calendar v3 |
| docs/app | PWA de entrada; configuração do destino e identidade visual |
| docs/fitness, docs/masters | Catálogos de conteúdo genérico publicáveis |

O servidor é a fonte de verdade. O cliente deriva gráficos, filtros e contadores a partir do estado autorizado; não pode conceder XP. O layout desktop inicia em 960 px. Dados de formulário dos painéis mobile continuam no DOM enquanto alternam visões; Ficha renderiza as visualizações separadamente para evitar gráficos ocultos e conteúdo longo.

## Modelo de dados

[docs/schema.json](schema.json) descreve o esquema v1 e sementes de referência. A versão **0.9.5 do produto não muda o schema_version 1 do banco**. Campos a seguir apresentam nomes reais usados pelo servidor.

| Aba | Identificação, relações e campos principais |
|---|---|
| Config | chave, valor, descricao; schema_version, xp_geral, xp_especifico, xp_nivel |
| Atributos | id, nome, icone, descricao; FOR, DES, CON, INT, SAB, CAR |
| Dificuldades | id, nome, multiplicador; MF/F/M/D/MD |
| Habilidades | id, nome, categoria, atributo_sugerido, pai_id, descricao, ativo; catálogo compartilhado |
| Caracteristicas | id, nome, unidade, tipo, privacidade, ativo; catálogo compartilhado |
| Personagens | id, email, nome, classe, avatar, criado_em, ativo |
| Missoes | id, owner (e-mail), titulo, descricao, atributo, tarefas_json, medicoes_json, referencias, ativo, atualizado_em |
| Campanhas | id, owner, titulo, descricao, atributo, tipo, intervalo_dias, missoes_json, medicoes_json, ativo, atualizado_em |
| Instancias | id, personagem_id, campanha_id, missao_id, ordem, ciclo, disponivel_em, snapshot_json, criado_em |
| Eventos | id, personagem_id, instancia_id, tipo, alvo_id, data_hora, payload_json |
| Metas | id, personagem_id, caracteristica_id, valor_alvo, unidade, atualizado_em |
| Interacoes | id, remetente_id, destinatario_id, tipo, mensagem, snapshot_json, status, criado_em, respondido_em, instancia_id |
| Agendamentos | id, personagem_id, instancia_id, inicio, fim, agenda, popup, email_min, status, event_id, sync, mail_key, mail_status, atualizado_em |
| PerfisTreino | personagem_id, perfil_json, atualizado_em |
| PerfisMestres | personagem_id, trilha_id, perfil_json, atualizado_em |

As últimas duas tabelas são criadas sob demanda pelos mestres e não fazem parte das sementes básicas publicadas em schema.json. Interacoes/Agendamentos também possuem rotinas de criação sob demanda/validação. Não renomeie cabeçalhos. `initDatabase` cria abas ausentes, preenche sementes somente quando a aba está vazia e valida cabeçalhos já existentes; não reescreve todas as sementes de bases já usadas. Alterações de catálogo são feitas por rotinas explícitas ou pelo app. O limite de 45 mil caracteres por campo textual composto evita ultrapassar a capacidade usada pelo Sheets; texto iniciado por caracteres que poderiam virar fórmula é protegido ao gravar.

### Registros e consistência

- Missões/campanhas são definições por e-mail; instâncias vinculam-se ao personagem. Snapshots congelam tarefas, efeitos, materiais e contexto de campanha na execução. Instâncias existentes não são recalculadas se a definição for editada.
- Eventos de tarefa (`task`) processam efeitos específicos, XP geral na última tarefa, medições e séries; o par instância + tarefa é idempotente sob lock. `measurement` guarda medição manual; `activity` e `attempt` representam alterações/pausas sem XP.
- Nível e XP são derivados dos eventos, não de campos editáveis na ficha. Recorrência de campanha aberta é materializada em `stateFor_` com IDs estáveis por grupo/ciclo/ordem; fechada verifica anteriores concluídas. Disponibilidade não depende de agendamento de calendário.
- Agendamento separado da experiência; IDs de eventos de calendário, chaves e estados de envio são persistidos para reduzir duplicação. Cancelar horário não elimina a execução.
- Pressão: `{systolic,diastolic,setting,device,arm}` e metadados `id,value,unit,scope,at`. Setting: home/professional; device: wrist_electronic/arm_electronic/arm_manual; arm: left/right. Registros anteriores podem não ter todos os campos. Outros tipos number, date (ISO YYYY-MM-DD), text. Intervalos numéricos do validador não são faixas clínicas.
- Datas/horários ISO de eventos e compromissos; exibição/agrupamento em America/Sao_Paulo. Médias, recortes e contagens são análises descritivas de registros. Tabelas temporais descendentes; gráficos ascendentes.

## Interface de servidor (não é API REST pública)

Chamadas HTML Service autenticadas:

| Grupo | Funções públicas |
|---|---|
| Estado e manutenção | getState, initDatabase |
| Edição e jogo | save, start, complete, measure, pauseMission |
| Biblioteca | installStarter, installStarterCampaign, prepareWalkRecord |
| Companhia | sendInteraction, respondChallenge, setSocialEmail |
| Planejamento | savePlanning, cancelPlanning, retryPlanning, setPlanningEmail |
| Treino | getFitnessAssistant, previewFitness, installFitness, installFitnessSkills |
| Estudo | getStudyMasters, previewStudyMaster, installStudyMaster |

`getState` retorna personagem autorizado ou null, catálogos, modelos próprios, instâncias, eventos, XP derivado, metas, biblioteca, estado social e planejamento. Funções internas terminadas em underscore são auxiliares, não um contrato de integração externa. A interface pode evoluir antes da v1; não há API externa versionada garantida.

## Segurança e privacidade

- Manifesto: USER_ACCESSING, ANYONE (usuário autenticado com conta Google); allowlist de e-mails em Script Properties. Verificação por `Session.getActiveUser().getEmail()`, normalizada, sem e-mail implica negar acesso. Gatilho usa conta efetiva e valida allowlist. Não publicar como proprietário/usuário anônimo.
- Propriedades: SPREADSHEET_ID e ALLOWED_EMAILS em Script Properties; preferência de Companhia por ID do personagem no servidor; preferências de e-mail/calendário de planejamento em UserProperties.
- Modelos, eventos, metas, perfis e agendamentos são filtrados no servidor. Habilidades/Características podem ser editadas por jogadores autorizados e são compartilhadas. Os usuários editores da planilha têm acesso direto a todos os dados: a separação do app **não equivale a isolamento físico ou controle de segurança do Sheets por linha**.
- Na Companhia, perfis básicos e eventos filtrados de usuários permitidos; títulos apenas com consentimento no modelo. Sem valores de saúde, notas de diário ou medições privadas na crônica. Desafios não copiam mídia ou séries privadas. A timeline apresenta até 120 itens; resumo recalcado do conjunto disponível.
- E-mails de Companhia usam preferências do destinatário (ativo por padrão); conteúdo da mensagem fica no app. Não enviar senha, token, diagnóstico ou dados confidenciais em títulos de missões.
- Calendar v3, Sheets, userinfo.email, MailApp e ScriptApp são os escopos do manifesto. Apps Script/GitHub Pages/serviços externos têm cotas, indisponibilidade e políticas próprias. Não há telemetria analítica própria.
- Nenhuma orientação médica, garantia de resultado sobrenatural, proteção contra editores do banco ou disponibilidade 24/7. Backup, avaliação clínica e confidencialidade dependem de práticas adequadas fora do app.
