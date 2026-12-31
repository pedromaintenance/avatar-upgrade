# AvatarUpgrade · v1.5.1

**RPG cooperativo de desenvolvimento pessoal** · Avatar Forge · 29/12/2026

O AvatarUpgrade transforma atividades reais de aprendizagem, cuidado, trabalho criativo e desenvolvimento pessoal em missões, habilidades, experiência e campanhas. Acompanhe o progresso individual, planeje compromissos e compartilhe conquistas voluntariamente com outros personagens autorizados.

A versão 1.0.0 consolida a base da 0.9.5 e acrescenta a biblioteca de produção criativa: 18 missões, 3 campanhas opcionais e 14 habilidades disponíveis por importação. O foco permanece planejar, executar atividades reais dentro ou fora do app e registrar o progresso, sem transformar o jogo em plataforma de cursos. A promoção foi aprovada pelo mantenedor; a publicação do Apps Script e a homologação real permanecem etapas operacionais.

A v1.1 acrescenta o **Avatar Forge**, estúdio de sete famílias artísticas com prévias reais, editor por peças, cores personalizadas e preservação das aparências por estilo. Veja o [manual de Avatar Forge](docs/avatar-forge.md).

A v1.1.2 permite cancelar execuções de missões e campanhas, reagendar sem duplicar e consultar cancelamentos no histórico. O cancelamento preserva XP de tarefas já concluídas, não concede bônus de conclusão e encerra agendamentos e lembretes vinculados. O modelo da biblioteca permanece disponível. Em campanhas, a confirmação encerra o grupo em andamento, inclusive suas recorrências futuras.

A v1.1.3 rebalanceia os níveis geral, de atributos e de habilidades com uma curva exponencial: o primeiro nível custa 100 XP (base configurável) e cada avanço custa 35% a mais, arredondado para cima. Todo XP histórico permanece intacto e os níveis são recalculados automaticamente, sem migração de dados. O estado retorna `levels` com nível, custo, limiar, XP restante e progresso; `xp` permanece inalterado.

A v1.1.5 registra progressão de repetições por personagem, missão, movimento e carga: média de conforto, último recorde e próximo patamar opcional. Informe as repetições reais e classifique a sessão como confortável ou exigente no formulário de conclusão. A média usa até cinco sessões confortáveis recentes; o patamar só é exibido após três dias distintos com registros confortáveis recentes, usando a menor referência recente arredondada para baixo + 1. Séries são comparadas por série e medições/repetições livres por sessão; registros antigos contribuem para o recorde, não para uma estimativa de conforto. Não há meta obrigatória ou aumento automático do esforço, nem mudança de XP. Para movimentos sem séries fixas, habilite **Registrar repetições livres** na edição do subitem se ainda não aparecer.

A v1.1.4 oferece conclusão rápida de missões ativas na ficha, agenda, planejamento (inclusive sem horário), lembretes e biblioteca. **Concluir todas** registra as tarefas ainda pendentes de uma vez. Se houver medições ou séries, um formulário único reúne os dados exigidos. A confirmação de atividades físicas continua obrigatória. Cada tarefa conserva seu evento e XP; a conclusão geral é concedida uma única vez.

A v1.1.6 acrescenta **Inserir série** nos exercícios com repetições. Cada série é persistida imediatamente, com repetições, carga opcional e classificação de esforço. O exercício permanece aberto até a conclusão explícita; não se exige atingir a quantidade de séries do modelo quando já há registros individuais. Métricas de repetições da tarefa são somadas automaticamente; XP é atribuído somente na conclusão. O histórico por série é separado de totais antigos por sessão e não é duplicado na conclusão.

## Acessos

- **[Abrir / instalar AvatarUpgrade](https://pedromaintenance.github.io/avatar-upgrade/app/)** — endereço permanente do portal PWA.
- [Oficina de conteúdo](https://pedromaintenance.github.io/avatar-upgrade/) — editor público de definições JSON, sem acesso ao banco privado.
- [Catálogo de Educação Física](https://pedromaintenance.github.io/avatar-upgrade/fitness/) — movimentos e referências.
- [Catálogo dos Mestres de Estudo](https://pedromaintenance.github.io/avatar-upgrade/masters/) — trilhas e módulos.
- [Configuração do destino atual](docs/app/config.json) — única fonte do URL /exec para o portal. O link não é uma credencial; a conta Google e a allowlist controlam o acesso.

## Documentação oficial

O [suplemento de lançamento 1.0](docs/release-v1.0.md) atualiza a documentação técnica da 0.9.5, preservada como referência histórica da base funcional.

| Documento | Conteúdo |
|---|---|
| [Avatar Forge v1.1.0](docs/avatar-forge.md) | Estúdio, sete estilos, exportação, compatibilidade, licenças e testes |
| [Release 1.0.0](docs/release-v1.0.md) | Escopo atual, biblioteca criativa, migração, testes e implantação |
| [Catálogo criativo JSON](docs/creative-production.json) | Definições dos 18 modelos, 3 campanhas e 14 habilidades |
| [Manual do jogador](docs/manual-v0.9.5.md) | Todas as abas, desktop, mobile, PWA, XP, missões, medições e cooperação |
| [Arquitetura e dados](docs/architecture-v0.9.5.md) | Componentes, tabelas, contratos, segurança, privacidade e limitações |
| [Manual de operação e implantação](docs/operations-v0.9.5.md) | Configuração inicial, atualização, Google Agenda, e-mails, backup e recuperação |
| [Guia de criação de conteúdo](docs/content-v0.9.5.md) | JSON, materiais, catálogos, mestres, validação e importação |
| [Qualidade e homologação](docs/qa-v0.9.5.md) | Suíte automatizada, cenários manuais e condições de lançamento |
| [Changelog](CHANGELOG.md) | Histórico e escopo consolidado da release |
| [Roadmap](ROADMAP.md) | Melhorias previstas, separadas das funcionalidades já entregues |
| [Créditos de ícones](docs/icons.md) | Atribuição dos recursos de terceiros |

O [README anterior](https://github.com/pedromaintenance/avatar-upgrade/blob/645fe3f88a8fd0b33920ef62b6ecea6872732a05/README.md) permanece disponível no histórico para consulta de decisões e notas antigas. Use os documentos acima como referência atual.

## Funcionalidades ativas

- **Ficha:** Avatar Forge com sete estilos (incluindo low-poly original), seis atributos, rankings e radars por nível, indicadores por período, missões em andamento, cardápio pesquisável e agenda do dia.
- **Desempenho:** histórico pessoal, gráficos Chart.js, indicadores de XP/tarefas/missões, comparação de períodos, filtros e tabelas cronológicas do mais recente ao mais antigo.
- **Companhia:** retratos, interações, desafios com aceite, crônica de atividades e notificações por e-mail.
- **Missões e Campanhas:** modelos, execuções, histórico, pesquisa, filtros, agrupamento, edição, registro de caminhada, sequenciamento e recorrência.
- **Planejamento e Lembretes:** agendamento, visão diária/semanal/mensal, sincronização opcional com Google Agenda e e-mails.
- **Mestre de Treino:** questionário, 96 movimentos em 16 áreas, métodos estruturados, trilhas técnicas, aulas e prévia de campanhas.
- **Mestres de Estudo:** cinco trilhas de magia, questionários por tópico, pré-requisitos e geração de campanhas.
- **Habilidades e Medições:** catálogos, evolução, registros privados, características, metas pessoais e séries/repetições.
- **Importar:** 82 modelos de missão, 19 modelos de campanha, incluindo as novas escolas Produção de software, Desenvolvimento de jogos e Desenho e ilustração; conteúdo JSON revisável.

## Estrutura do repositório

```text
apps-script/
  Code.gs            Motor, registros, XP, cooperação, planejamento
  Index.html         Interface e lógica cliente responsiva
  Fitness.gs         Catálogo e motor de treino
  StudyMasters.gs    Motor de estudo e perfis
  StudyCatalog.gs    Catálogo de estudo gerado
  appsscript.json    Manifesto, escopos, Calendar v3, V8
docs/
  index.html         Oficina pública
  app/               Portal instalável, ícones E2 e configuração
  schema.json        Referência de sementes e cabeçalhos
  starter-missions.json  Recorte público inicial de modelos
  creative-production.json Catálogo criativo 1.0, sincronizado com runtime
  fitness/           Catálogo público de treino
  masters/           Contrato e catálogos JSON de estudo
scripts/             Geradores de catálogos sem dependências npm
tests/               Testes Node.js com serviços simulados
.github/workflows/   Publicação da oficina e portal (somente docs/)
VERSION              Versão do produto, independente do esquema do banco
```

## Instalação e atualização

Requisitos: conta Google autorizada, planilha privada, Apps Script com API habilitada, Git e Node.js/clasp. O projeto Apps Script existente deve apontar para `apps-script/` no arquivo local `.clasp.json`.

No Windows PowerShell:

```powershell
cd "$HOME\AppsScript\AvatarUpgrade"
git pull origin main
clasp.cmd status
clasp.cmd push
```

Atualize a implantação web no editor do Apps Script, mantendo **Executar como usuário que acessa** e acesso autenticado. Se o URL /exec mudar, atualize apenas `docs/app/config.json` no GitHub. Leia o [manual de operação](docs/operations-v0.9.5.md) antes de configurar um banco novo.

## Testes

Nenhuma instalação npm é necessária para os testes existentes. Execute na raiz, com Node.js moderno:

```powershell
Get-ChildItem tests/*.test.js | ForEach-Object {
    node $_.FullName
    if ($LASTEXITCODE -ne 0) { throw "Falha: $($_.Name)" }
}
node scripts/build-fitness-catalog.js --check
node scripts/build-study-catalog.js --check
```

A release foi verificada com 16 arquivos de testes automatizados e dois verificadores de catálogo. Isso não substitui a homologação real de OAuth, notificações, sincronização Google Agenda e navegadores/dispositivos.

## Privacidade e limites

O app executa como o usuário autenticado e valida `ALLOWED_EMAILS` no servidor. Registros privados são filtrados por personagem; os catálogos de habilidades e características são compartilhados. **Quem tem acesso direto à planilha pode ver e modificar todos os dados nela.** Não é um prontuário, nem um sistema de isolamento forte entre usuários da mesma planilha. Não publique e-mails, tokens, IDs de planilhas ou dados pessoais no repositório. Medições e XP não são avaliações clínicas ou recomendações de saúde.

Consulte o [roadmap pós-v1](ROADMAP.md) para o que ainda não está implementado.

## Planejamento de rotinas (v1.2.0)

- **Campanhas → Agendar:** configure início, duração, Google Agenda e canais de lembrete de cada missão; escolha data, frequência diária/semanal/mensal, intervalo e número de ocorrências. Os horários da campanha substituem as preferências independentes da missão.
- **Missões → Tornar recorrente:** agende execuções independentes; em edição, salve duração padrão e horário ideal. O seletor Cardápio permite pesquisar e navegar por categoria.
- **Planejamento → Replicar dia/semana/mês:** selecione o período de origem, confira a prévia e escolha a primeira data de destino e repetições. A cópia preserva horas, durações, lembretes e vínculos de campanha; exclui cancelados e não transporta XP, medições ou conclusões. Duplicatas exatas são ignoradas; sobreposições são contabilizadas. Ao copiar mês inteiro, dias excedentes ao mês de destino são ignorados. Para recorrência mensal de um dia isolado, o último dia válido é usado.
- **Convidar companhia:** a pessoa recebe um convite na Companhia/Planejamento, pode recusar ou escolher a data inicial e aceitar. São importados modelos e campanhas vinculados, inclusive as demais missões da campanha, sem sobrescrever modelos já importados. As novas execuções pertencem exclusivamente à conta destinatária. E-mails respeitam as configurações de Companhia do destinatário.
- **Exercícios Diários:** modelo reconhecido pelo título; na ausência de ajustes próprios, Mobilidade 18:00 (15 min, e-mail 30 min antes), Aeróbica 18:15 (15 min), Força 18:30 (30 min); nenhuma das duas últimas tem lembrete. Todos com sincronização Google Agenda. Confirme no assistente para criar os compromissos.
- Lembretes de 0 e 5 minutos disponíveis. O canal e-mail exige autorização e gatilho ativo; o disparo é verificado em intervalos de cinco minutos.
- Limite de 120 compromissos por operação, com até 40 sincronizações de calendário imediatas; use nova operação para ampliar o horizonte e a opção de sincronizar pendências para o restante. Não são regras infinitas de calendário: as ocorrências possuem identidade independente para conclusão/cancelamento e não são renovadas automaticamente.
- A aba `Rotinas` é inicializada automaticamente pelo backend para preferências e convites. Não há mudança nos registros de XP existentes. Testes: `node tests/routines.test.js`, além de `planning`, `engine`, `day-rail` e `home-dashboard`.

## Salão da Companhia e Caminhos (v1.3.0)

- A aba Companhia torna-se um lobby com os avatares reais, classe equipada, status manual, medalhas compartilhadas voluntariamente, ações sociais existentes, presentes simbólicos e convite de rotina. A linha do tempo possui filtros para interações, desafios pendentes e atividade; inclui conquistas próprias e as medalhas que a Companhia escolheu compartilhar.
- A aba **Conquistas** contém duas seções: Caminhos de classe e Conquistas. Sete classes básicas (Guerreiro, Explorador, Guardião, Erudito, Mago, Emissário, Artífice) podem ser equipadas livremente. Cada uma oferece duas especializações, desbloqueadas pelo nível 3 e 5 do atributo associado. A maestria acompanha o nível desse atributo. Trocar classe não altera XP, efeitos de missões nem a identidade livre existente.
- 24 medalhas de cinco raridades, com critérios verificáveis: missões concluídas, tarefas, dias ativos distintos, habilidades, campanhas, estudo, magia, retomada de missão e níveis. Progresso retroativo é reconhecido ao carregar a ficha; a data de desbloqueio corresponde ao reconhecimento pelo sistema, não à data histórica original. Nenhum XP adicional é concedido. Uma medalha desbloqueada pode ser equipada como título; as de outros jogadores ficam privadas por padrão.
- Sino global: interações recebidas, respostas a desafios, convites de rotina pendentes, conquistas, especializações e compromissos próximos. Notificações são consultadas ao recarregar os dados, sem serviço de push; o sino lista até 80 registros, e permite abrir a aba correspondente ou marcar os itens como lidos. O status da Companhia é manual, não presença online em tempo real.
- Migração automática e não destrutiva na aba ProgressaoRPG (preferências, desbloqueios e leitura de notificações). Não requer edição manual das abas antigas. Presentes são simbólicos, não integram inventário nem economia. Campanhas cooperativas, artefatos e bônus de classe não fazem parte desta entrega.
- Testes: node tests/rpg.test.js (classes bloqueadas e desbloqueáveis, preservação de XP, medalhas, isolamento e compartilhamento, presentes e leitura). Os testes de engine, planning, routines, day-rail e home-dashboard permanecem válidos.

## Salão da Glória (v1.4.0)

A aba Conquistas abre na galeria, com 67 medalhas (as 24 originais, 35 novas, incluindo três secretas, e oito selos de conclusão de coleção). Os oito conjuntos são Crônica do Aventureiro, Ritual da Constância, Biblioteca dos Eruditos, Forja dos Criadores, Grimório Arcano, Os Seis Caminhos, Laços da Companhia e Domínio do Tempo. A conclusão de todas as medalhas não secretas de uma coleção desbloqueia seu selo lendário equipável; segredos não são obrigatórios para o selo.

- Progresso, busca, filtros de coleção, raridade, situação e segredos; ordenação por proximidade, reconhecimento recente, raridade e nome.
- A Forja considera os efeitos de XP de habilidades: IDs do ramo de produção de software (incluindo programação), categoria Jogos e categoria Arte. Cada tarefa concluída conta uma vez por área, mesmo com vários efeitos naquela área. Não exige programação manual. A classificação usa o catálogo atual de habilidades.
- O Domínio do Tempo conta instâncias concluídas com agendamento não cancelado, sem impor pontualidade ou duração. Laços da Companhia conta desafios recebidos e concluídos, não o número de mensagens enviadas. Não há metas de perda de peso, intensidade de treino ou dias consecutivos obrigatórios.
- Vitrine: fixe até três medalhas conquistadas ou use a seleção automática das três últimas reconhecidas. A vitrine de outra pessoa só aparece com o compartilhamento de medalhas ativado. Selos também podem ser equipados como títulos.
- Segredos só revelam nome, descrição, raridade e requisitos quando desbloqueados. Descobertas e selos geram notificações e aparecem na linha do tempo conforme preferências.
- Mantém os IDs, datas de reconhecimento e títulos anteriores; novos desbloqueios são reconhecidos retroativamente com a data da primeira consulta que os identifica. Não altera XP.
- Sem migração manual: o campo featured é adicionado ao JSON ProgressaoRPG quando necessário. Testes: node tests/rpg.test.js e node tests/rpg-gallery.test.js, além das suítes anteriores.


### Fila de missões (v1.4.1)

A Ficha e a aba Missões separam as execuções pendentes em **Em andamento** (agendadas para hoje e avulsas/sem horário já disponíveis) e **Planejadas** (amanhã, restante da semana, restante do mês, posteriores e atrasadas). A classificação usa o calendário de Brasília, se atualiza na virada do dia e mantém os compromissos, histórico e XP intactos. A pesquisa e os filtros por período permitem localizar as futuras sem poluir a fila atual. Atrasadas ficam em um grupo próprio, com acesso pela Ficha, e podem ser reagendadas.


### Sala comunal (v1.5.0)

Na aba Companhia, clique em **Entrar na sala comunal**. Uma única pessoa importa o pacote privado `Sala_Comunal_AvatarUpgrade.json` entregue separadamente. O pacote contém a renderização do mapa criado no RPG Map Maker, os eventos originais e o banco de 15 charsets (120 slots). As artes não são publicadas neste repositório público. O arquivo é armazenado em blocos na aba `SalaComunalAssets` da planilha privada já compartilhada com a Companhia. Não exige novo escopo de OAuth.

Na primeira entrada cada perfil escolhe seu sprite. A seleção é persistida no servidor por ID do personagem e só pode ser alterada pelo próprio perfil; não altera o retrato da Ficha. O evento Casal mostra a seleção do outro perfil, ou o sprite original do mapa enquanto a pessoa não escolher. A cada 15 segundos de sala aberta o sprite do outro perfil é atualizado. Jude e Casal passeiam localmente dentro do raio e ritmo de seus eventos. Não há sincronização de coordenadas em tempo real nesta versão.

Use setas/WASD, botões direcionais ou toque para caminhar; E ou Interagir para acessar os eventos próximos. A entrada sempre usa o evento spawn do mapa. Os locais dão acesso às telas existentes. Para a instalação inicial, basta importar o pacote pelo próprio app, sem executar initDatabase. O pacote deve permanecer privado; use os recursos do RPG Maker conforme a licença aplicável.

Teste: `node tests/communal-room.test.js` (opcionalmente passe o caminho local do pacote privado para validar os eventos reais).
