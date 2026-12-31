# Changelog — AvatarUpgrade

Registro de releases e mudanças por entrega. Versões intermediárias sem numeração oficial confirmada são consolidadas na 0.9.5; não atribuímos retroativamente números diferentes aos commits. A versão de schema do banco é independente da versão do produto.

## [1.5.1] — 31/12/2026

- Corrige conflito de nome-base no Google Apps Script: backend da sala passa a `CommunalRoomBackend.gs`, mantendo `CommunalRoom.html`.

## [1.5.0] — 31/12/2026

- Sala comunal interativa via Companhia, usando pacote privado do RPG Map Maker, entrada definida no mapa e controles por teclado, toque e botões.
- Escolha de sprite persistida por perfil, com biblioteca pesquisável, evento Casal recíproco e fallback do mapa.
- Jude e Casal animados conforme os movimentos do mapa; atalhos dos eventos para as telas existentes.
- Arquivo de ativos separado do GitHub público; testes de coordenadas, movimento, persistência, autorização por perfil e fallback.

## [1.4.1] — 31/12/2026

- Fila de missões: hoje e avulsas em andamento, demais em Planejadas, agrupadas por período, com busca e filtros.
- Agendamentos futuros não ocupam os cards de missões em andamento; atrasadas têm grupo próprio e atalho.
- Continuar uma missão da biblioteca prioriza o compromisso de hoje ou uma execução avulsa, sem abrir uma ocorrência futura por engano.
- Teste de regressão com 121 execuções e classificação na virada do dia; sem alteração de XP ou exclusão de agendamentos.

## [1.4.0] — 31/12/2026

- Salão da Glória: 67 medalhas em oito coleções, três segredos e oito selos lendários de conclusão.
- Vitrine de até três medalhas fixadas; filtros, pesquisa, ordenação e indicadores responsivos.
- Critérios para produção de software, jogos, arte, desafios concluídos e agenda; reconhecimento retroativo sem XP adicional.
- Preserva IDs e desbloqueios existentes, títulos equipáveis, privacidade e leitura de notificações; testes de galeria, coleção e isolamento.

## [1.3.0] — 31/12/2026

- Salão da Companhia responsivo com avatares, classe, disponibilidade manual, presentes simbólicos, convite de rotina e filtros de timeline.
- Sete classes básicas e 14 especializações desbloqueadas por níveis de atributo, sem modificar XP/identidade livre.
- 24 conquistas retroativas em cinco raridades, progressão, títulos equipáveis, compartilhamento voluntário.
- Central de notificações com leitura persistida e navegação aos módulos; nova aba ProgressaoRPG criada automaticamente.
- Testes de progressão, privacidade e regressão.

## [1.2.0] — 30/12/2026

- Agendamento em lote de campanhas, missões recorrentes, cópia de dia/semana/mês e convites de rotina com aceite e importação isolada de modelos e campanhas.
- Preferências de duração e horário por missão e por campanha; pré-configuração Exercícios Diários das 18h às 19h, somente Mobilidade com e-mail 30 min antes.
- Cardápio pesquisável nos seletores de missão; lembretes na hora e 5 min antes; prévia, prevenção de duplicatas e contagem de conflitos.
- Execuções independentes, recorrência finita de até 120 compromissos por operação, persistência dedicada na aba Rotinas, testes de isolamento e idempotência.

## [1.1.7]

- Corrige a abertura de Companhia quando a linha do tempo inclui desafios ou conquistas com tarefas; remove a referência indevida ao painel de repetições privado.
- Exibe estado de erro com opção de tentar novamente caso a renderização de Companhia falhe, em vez de manter a aba anterior visível.
- Adiciona teste de regressão de interface para desafios, conquistas e linha do tempo vazia.

## [1.1.6]

- Inserção individual e persistente de séries, sem concluir o exercício, com repetições reais, carga opcional e esforço.
- Conclusão individual ou em lote reaproveita as séries já registradas e soma as medições de repetições; XP só na conclusão e sem duplicação.
- Estatísticas por série e histórico da execução, preservados até em missões canceladas; totais legados por sessão separados.
- Testes de registro, idempotência, autorização, cancelamento, conclusão e interface.

## [1.1.5] — 2026-12-30

- Progressão individual de repetições nas fichas da biblioteca e da execução, bem como nos formulários de conclusão individual e em lote. Registros reais de séries, medições de repetições e repetições livres; carga externa opcional e classificação de conforto.
- Média de conforto das cinco últimas sessões marcadas como confortáveis; recorde no mesmo contexto (missão, subitem/variante, modo e carga); próximo patamar opcional somente após três dias distintos de registros confortáveis recentes. Nenhuma meta altera XP, exige recorde ou preenche automaticamente o realizado.
- Aproveita eventos anteriores para o recorde, sem inferir conforto retroativamente. Sem alteração de schema nem reinicialização. Testes de cálculo e persistência.

## [1.1.4] — 2026-12-30

- Conclusão rápida em cartões de missões ativas, agenda, planejamento, biblioteca e lembretes; ação **Concluir todas** na missão expandida, mantendo a conclusão por tarefa.
- Validação de todas as tarefas antes da gravação em lote. Formulário único para séries e medições obrigatórias, confirmação física, preservação do progresso anterior, bônus único, bloqueios de campanha, privacidade e encerramento dos lembretes.
- Testes de regressão do processamento em lote, agenda e ficha.

## [1.1.3] — 2026-12-30

- Curva de progressão exponencial: +35% no custo por avanço de nível, arredondado para cima. Aplicada ao nível geral, atributos e habilidades, com XP e recompensas existentes preservados.
- Barras, XP restante, rankings e radares recalculados em desktop e mobile; estado do servidor inclui níveis derivados para integrações.
- Sem alteração de schema ou reinicialização de banco. Testes de limiares, progresso e paridade cliente/servidor.

## [1.1.2] — 2026-12-29

- Cancelamento de execuções individuais e de campanhas em andamento, com confirmação e histórico separado de conclusões.
- Reagendamento da mesma execução pela ficha, biblioteca e planejamento; iniciar uma missão avulsa já aberta retorna a execução existente.
- Preserve tarefas concluídas e XP já ganho; não conceda conclusão, remova pendências e encerre eventos de agenda e lembretes vinculados.
- Testes de regressão de cancelamento, autorização, XP, duplicatas, reagendamento e campanhas.

## [1.1.1] — 2026-12-29

- Ajuste de proporções do Avatar Forge para ampliar o espaço das opções.

## [1.1.0] — 2026-12-29

### Avatar Forge
- Novo estúdio integrado à ficha, com sete estilos independentes e preservação do editor low-poly clássico (15 controles, 133 opções).
- Seis bibliotecas de arte distribuídas localmente através do DiceBear 9.4.3: Adventurer, Lorelei, Avataaars, Open Peeps, Pixel Art e Bottts. Nenhuma geração depende de API externa.
- Galeria de estilos, seleção visual por categoria e miniaturas paginadas, cores de paleta e livres, aleatorização e restauração apenas do estilo selecionado.
- Aparências armazenadas por estilo no campo avatar (`af2:`); leitura de `lp1:` preservada, sem alteração de schema, conta, nível, XP ou histórico.
- Exportação da arte ativa em SVG e das configurações em JSON; créditos, licenças, gerador reproducível e validação de servidor por lista permitida.
- Layout desktop e mobile, painel de prévia, categorias com rolagem independente.
- 16 testes Node.js, catálogos de estudo/treino e verificação de interface Chromium em 1440/390 px. A implantação e a homologação com contas reais são etapas separadas.

## [1.0.0] — 2026-12-28

### Adicionado
- 18 modelos editáveis na biblioteca inicial: produção de software, desenvolvimento de jogos e desenho/ilustração; 82 modelos no total.
- 3 campanhas fechadas opcionais: A Oficina do Arquiteto, A Forja dos Mundos e O Ateliê do Artífice; 19 modelos no total.
- 14 habilidades criativas com instalação aditiva, sob demanda, ao importar os modelos; distinção entre produção assistida por IA, programação direta, concepção visual e desenho manual.
- Catálogo público `docs/creative-production.json` e testes de paridade, migração, idempotência, isolamento e XP.
- Suplemento de lançamento 1.0, versão do produto atualizada, documentação histórica preservada.
 
### Direção do produto
- O jogo coordena atividades reais, agenda e progresso; flashcards, estudo aprofundado e ferramentas produtivas especializadas podem ficar em aplicações externas. Nenhum recurso anterior foi removido.
- Promoção 1.0 aprovada pelo mantenedor; a implantação Apps Script e a homologação real são separadas da release do repositório. O link do PWA só muda após a nova implantação.

## [0.9.5] — 2026-12-28 (pré-v1)

### Adicionado e aprimorado desde a documentação v0.6
- Biblioteca de missões e campanhas com visões, filtros, pesquisa textual, paginação, cards, ordenação e agrupamento; registro de caminhada em km.
- Mestre de Treino: 96 movimentos, 16 áreas, 7 atalhos, 12 métodos, 16 trilhas e árvore de 44 habilidades opcionais; prévia e criação de campanhas sem início automático.
- Mestres de Estudo: cinco trilhas, 9 módulos do Principia Discordia e 20 níveis do Manual do Psiconauta; diagnóstico, pré-requisitos, prévia e pacotes versionados.
- Medição de pressão registra tipo de aferição, dispositivo e braço; atalhos pelas três últimas medições e busca de características.
- Canal de e-mail de Companhia separado de lembretes de missão; envio após interações e respostas, controlado pelo destinatário.
- Agenda lateral em 12 blocos de duas horas no desktop, agregação dos blocos passados e agendamento direto.
- Ficha desktop reorganizada em dashboard com seis atributos por nível, radar, Top 10/20 habilidades, cardápio de missões/campanhas, indicadores e fila de missões.
- Desempenho: explorador configurável de medições no topo, filtros por período, tipo/dispositivo/braço, horário, agregação, série e diversas visualizações.
- Layout compacto para as 11 abas restantes: filtros laterais, painéis paralelos, históricos e busca, questionários e prévias reorganizados, indicadores.
- Identidade visual E2: SVG, PNG, maskable, favicon, cache do portal, título do cabeçalho em tipografia sem serifa.
- Interface mobile dedicada: Hoje/Evolução/Cardápio, agenda recolhível, seletores de painéis, filtros recolhíveis, calendário selecionável por data, categorias expansíveis, navegação inferior e menu Mais.
- Ver valores dos gráficos cronológicos: **mais recentes primeiro**, sem alterar a ordem dos gráficos nem categorias.
- Atualização de endereço da implantação e documentação consolidada; correção dos adaptadores de quatro testes antigos e verificação dos 14 arquivos de testes e dois catálogos.

### Commits de referência
- [Redesign desktop](https://github.com/pedromaintenance/avatar-upgrade/commit/8dcf6581c58f721b4282ec83ab4a6c70412860c5)
- [Ícone E2](https://github.com/pedromaintenance/avatar-upgrade/commit/b226d50ff396fe8579b397ea0a8736b35222ab7c)
- [Cabeçalho](https://github.com/pedromaintenance/avatar-upgrade/commit/06776428e8da61fff942f872aad8ce4d8caf7d15)
- [Mobile](https://github.com/pedromaintenance/avatar-upgrade/commit/59c6239ebc0e4415c52e79ec72fdc66d5390b509)
- [Ordenação dos valores](https://github.com/pedromaintenance/avatar-upgrade/commit/645fe3f88a8fd0b33920ef62b6ecea6872732a05)

### Compatibilidade
Sem migração destrutiva, alteração de regra de XP ou mudança de versão de banco nesta consolidação. Registros antigos continuam disponíveis; dados ausentes de pressão podem ser filtrados como não informados. O link permanente do PWA permanece o mesmo. Homologação real ainda necessária; ver [QA](docs/qa-v0.9.5.md).

## 0.6 — Planejamento e lembretes
Agenda diária/semanal/mensal, compromisso associado a execução, Google Agenda opcional, avisos nativos e e-mail individual, gatilho e estado de sincronização.

## 0.5 — Portal PWA e análise
Portal GitHub Pages com config central, manifesto/cache restritos, navegação responsiva, gráficos Chart.js, períodos e comparação, valores em tabelas.

## 0.4 — Biblioteca, materiais e crônica
Missões com aulas/material, YouTube/imagem sob demanda, biblioteca inicial, pausas e mentores, atividade e resumos cooperativos.

## 0.3 — Avatar e aparência
Avatar vetorial low-poly, editor, compatibilidade com emblemas antigos; paletas e modos configuráveis.

## 0.2 — Companhia e Desempenho
Ícones de biblioteca, interações, desafios, indicadores e histórico privado.

## 0.1 — Motor inicial
Personagens, atributos, habilidades, características, missões e campanhas, instâncias/snapshots, XP, eventos, medições, metas e importação JSON.

Histórico detalhado: [README anterior fixado no commit do código](https://github.com/pedromaintenance/avatar-upgrade/blob/645fe3f88a8fd0b33920ef62b6ecea6872732a05/README.md).
