# AvatarUpgrade · v0.6

RPG cooperativo de desenvolvimento pessoal. Google Sheets é o banco privado; Apps Script é o jogo; GitHub Pages é a oficina pública de criação de conteúdo.

## Entregáveis

- `apps-script/Code.gs`: inicialização e motor de progresso, catálogos, personagens, missões, campanhas, instâncias, log de XP e medições.
- `apps-script/Index.html`: ficha responsiva, missões, campanhas, habilidades, medições e importação JSON.
- `docs/index.html`: oficina pública de edição, validação básica e prompt para ChatGPT.
- `docs/schema.json`: esquema das tabelas e sementes de catálogo; sem dados reais.
- `tests/engine.test.js`: teste simulado do motor, sem acesso ao Google.
- `.github/workflows/pages.yml`: publicação exclusiva de docs.

## Instalação no projeto Apps Script existente

1. Clone este repositório: `git clone https://github.com/pedromaintenance/avatar-upgrade.git`.
2. Na pasta raiz, crie **localmente** o arquivo `.clasp.json` contendo `{"scriptId":"ID_DO_SEU_SCRIPT","rootDir":"apps-script"}`. O ID está em Configurações do projeto.
3. Com clasp autenticado na conta pessoal e a Apps Script API habilitada em https://script.google.com/home/usersettings, execute `clasp push`. Confirme que o projeto é o AvatarUpgrade antes de sobrescrever o código inicial.
4. No editor do Apps Script, abra Configurações do projeto → Propriedades do script. Defina `SPREADSHEET_ID` com o ID da planilha privada e `ALLOWED_EMAILS` com os e-mails Google dos dois jogadores separados por vírgula. Nunca publique esses valores.
5. Execute `initDatabase` no editor, autorize o acesso e confirme "Banco validado". O procedimento cria tabelas ausentes sem apagar registros; a base inicial já pode existir.
6. Compartilhe a planilha **somente** com a outra pessoa autorizada como editora, após concordarem com acesso mútuo à base. Não é necessário compartilhar o projeto de código Apps Script.
7. Implantar → Nova implantação → Aplicativo da Web → Executar como **usuário que acessa** → acesso **qualquer pessoa com conta Google**, nunca anônimo. A allowlist no servidor restringe as operações aos dois e-mails. Se a conta não expuser e-mail, o sistema nega acesso.
8. Abra o link /exec, autorize como cada conta e crie os personagens. Para atualizações, faça `git pull`, `clasp push`, gerencie implantação e publique nova versão.

**Privacidade:** os registros de cada jogador são separados na interface e nas chamadas do servidor, mas quem tem acesso de edição à planilha pode ver e alterar todos os dados diretamente. Não use a base como prontuário médico; não crie links públicos ou coloque informações pessoais no GitHub, nem no Pages. Pressão e peso são medições, não diagnóstico, avaliação ou prescrição. Metas são inseridas pelo jogador, sem sugestão automática.

## Regras v0.1

XP geral fixo de 100 ao concluir todas as tarefas de uma instância. Cada efeito por tarefa: 20 × dificuldade (MF 0,25; F 0,5; M 1; D 1,5; MD 2). O atributo principal é sugerido aos subitens e pode ser alterado; cada tarefa exige pelo menos um atributo. Um novo subitem recebe o atributo selecionado no cabeçalho. Configurações XP em Config. Cada 100 XP = 1 nível adicional, partindo de 1. Habilidades têm ramo pai, sem transferência automática de XP.

Missões e campanhas são modelos privados por conta. Ao iniciar, uma instância recebe snapshot da definição. Campanhas fechadas desbloqueiam a próxima missão em ordem. Abertas criam novo ciclo na próxima atualização do app após a conclusão de todas as missões, com intervalo em dias desde a conclusão do ciclo. Arquivar uma campanha interrompe a criação de ciclos futuros; instâncias existentes persistem. Campanhas não concedem XP geral extra além das missões. Registros concluídos são idempotentes por tarefa + instância; medições e séries são registradas com horário ISO e contexto. Idade é derivada da data de nascimento. Peso-alvo é uma meta pessoal, não um valor calculado pelo sistema.

A aplicação usa dados relacionais de catálogo e snapshots JSON para tarefas/efeitos e eventos compostos. Isso preserva definições e recompensa histórica. A aba Eventos é fonte da experiência, sem edição manual recomendada. O limite do protótipo é 45 mil caracteres por registro composto.

## Desenvolvimento

No GitHub Settings → Pages selecione **GitHub Actions**. O fluxo publica apenas docs/. O site esperado (após implantação bem-sucedida) é https://pedromaintenance.github.io/avatar-upgrade/.
Valide o motor localmente: `node tests/engine.test.js`. O teste simula os serviços Google; não substitui a homologação em dois logins reais.

## Arte

Game-icons.net é a biblioteca indicada para uma futura curadoria de itens. Consulte https://github.com/game-icons/icons/blob/master/license.txt e credite os autores dos ícones incluídos. Nesta versão são usados emojis, sem dependência de arquivos externos.

## Roadmap

Inventário de conquistas, metas de longo prazo, gráficos históricos e filtros por atividade, árvore visual com ramificações, importação em lote, cancelamento de instâncias, biblioteca compartilhável de modelos, exportação pessoal e evolução de nível configurável. O protótipo não possui testes de OAuth ou navegador Apps Script real até a implantação.

### Expansão estratégica — bibliotecas e Mestres Mecânicos

**Objetivo:** transformar o AvatarUpgrade em uma plataforma de aprendizagem e desenvolvimento pessoal com bibliotecas amplas de missões concretas em todas as áreas, não apenas treinamento físico. O Mestre de Treino é a primeira implementação do padrão. Os itens abaixo são backlog planejado, não funcionalidades já entregues; a ordem é uma proposta, não um calendário fechado.

#### P1 — Motor reutilizável de Mestres Mecânicos

- [ ] Extrair do Mestre de Treino um motor comum, determinístico e extensível, sem depender de API de IA: catálogo de missões/tarefas, questionário configurável por domínio, regras de seleção, pré-requisitos e alternativas, agrupamento em missões/campanhas e prévia antes de salvar.
- [ ] Separar conhecimento, experiência, interesse, disponibilidade de materiais/recursos e estágio de aprendizagem; guardar respostas por personagem e contexto, permitir atualização das respostas e gerar recomendações explicáveis. O nível de XP não substitui conhecimento demonstrado nem decide sozinho a aptidão.
- [ ] Definir contratos versionados (JSON) para novos mestres, questões/respostas, regras, referências, trilhas, habilidades, missões e campanhas; habilitar importação/validação em lote de bibliotecas preparadas no ChatGPT, com identificadores estáveis, revisão e deduplicação.
- [ ] Distinguir missões de **estudo**, **prática**, **revisão**, **avaliação**, **projeto** e **registro**. Cada tarefa deve indicar ação concreta, objetivo de aprendizagem, material e evidência de conclusão proporcional; não devolver ao jogador a tarefa de inventar o conteúdo.
- [ ] Integrar os mestres ao sistema já existente de atributos obrigatórios, habilidades, XP ponderado, progressão, missões/campanhas, planejamento, Google Agenda e lembretes. Nada é iniciado ou agendado sem confirmação; preservar instâncias, histórico e privacidade.
- [ ] Criar painel de desenvolvedor no GitHub Pages com catálogo navegável, documentação de esquema, cobertura de materiais e pré-requisitos, status de revisão e importação/exportação de pacotes genéricos. Não publicar respostas pessoais, progresso privado, livros integrais ou dados de saúde.

#### P2 — Mestre de Magia (Pedro e Cacau)

- [ ] Biblioteca de estudo e práticas de magia do caos, organizada por obra, edição, capítulo ou nível, com leitura guiada, vocabulário, questões de compreensão, fichamento, revisão e exercícios simbólicos/diário de experiência.
- [x] **Principia Discordia**: 9 módulos de estudo e prática.
- [x] **Manual de Campo do Psiconauta** (Bluefluke): 20 níveis, quatro campanhas fechadas, 80 atividades possíveis e diagnóstico individual por capítulo.
- [ ] Ampliar com **Grimório dos 40 Servidores**, **Liber Null e Psiconauta** e **O Livro da Lei**, com possibilidade de outras obras.
- [ ] Questionário: obras disponíveis/lidas, capítulos/níveis concluídos, familiaridade com conceitos e práticas, objetivos, preferências e limites. Gerar trajetórias individuais: Cacau pode iniciar pelos fundamentos enquanto Pedro revisa lacunas e retoma níveis pendentes; permitir sessões compartilhadas sem igualar automaticamente o progresso.
- [ ] Campanhas fechadas por sequência de leitura e pré-requisitos; abertas para diário, revisão, reflexão e práticas pessoais apropriadas. Distinguir estudo histórico/simbólico de experiência subjetiva; não garantir resultados sobrenaturais. Referenciar edições usadas e materiais fornecidos/autorizados; produzir tarefas e questões originais sem reproduzir obras protegidas nem converter práticas perigosas em objetivos de jogo.

#### P3 — Mestre das Ciências Humanas

- [ ] **Arqueologia:** cultura material, contextos e estratigrafia, tipologia, documentação, conservação, leitura de relatórios, interpretação de evidências; exercícios com acervos autorizados, dados fictícios ou públicos, respeitando patrimônio e ética.
- [ ] **Antropologia:** escolas teóricas, etnografia, observação, parentesco, cosmologias, cultura e alteridade; estudos de caso, comparação de perspectivas e ética de pesquisa.
- [ ] **História:** temporalidade, fontes primárias/secundárias, crítica documental, historiografia, comparação de processos e elaboração de sínteses.
- [ ] **Sociologia:** teorias clássicas e contemporâneas, classes, trabalho, instituições, cultura, métodos e análise de dados; questões, estudos de caso e debates fundamentados.
- [ ] Questionários por formação prévia, temas de interesse, bibliografia disponível e nível de dificuldade; trilhas introdutórias e avançadas, com revisão espaçada e projetos. Permitir que Cacau e Pedro escolham especialidades e construam campanhas comuns.

#### P4 — Mestre de Engenharia e Estudos Acadêmicos

- [ ] Usar os materiais fornecidos/autorizados dos projetos de graduação e a bibliografia real das disciplinas, mapeando unidades, objetivos, dificuldades, atividades e avaliações, sem presumir acesso ao conteúdo de outros projetos do ChatGPT.
- [ ] Revisar disciplinas cursadas: Geometria Analítica, Cálculo Diferencial, Química, Métodos Computacionais, IA Aplicada, Administração, Economia e Extensão.
- [ ] Preparar as campanhas de 2027.1: Álgebra Linear e Ciências dos Materiais (13/01–31/03); Metodologia da Pesquisa (13/01–30/06); Cálculo Integral, Fenômenos Termoquímicos e Física do Movimento (01/04–30/06). Ajustar a sequência quando as ementas e datas oficiais estiverem disponíveis.
- [ ] Diagnóstico por tópico, lições objetivas, exemplos resolvidos originais, listas de exercícios graduadas, flashcards, simulados com feedback, revisão de erros e aplicações em Engenharia Mecânica/manutenção. Priorizar compreensão e aplicação; nunca completar avaliações acadêmicas automaticamente em nome do jogador.
- [ ] Expandir para engenharia aplicada: manutenção, SAP PM, confiabilidade, análise de dados, Power BI, programação, mecânica e projetos técnicos; usar exemplos anonimizados quando houver informação corporativa.

#### P5 — Expansão transversal da biblioteca

- [ ] **Música e arte:** teoria musical, guitarra, baixo, bateria, canto, composição, escuta analítica, desenho, escrita e criação de jogos.
- [ ] **Idiomas e comunicação:** diagnóstico de repertório, vocabulário, leitura, escrita e conversação.
- [ ] **Educação alimentar, bem-estar e vida prática:** letramento alimentar, preparo de refeições, organização doméstica, projetos pessoais, hábitos, cuidado e recuperação; sem metas restritivas automáticas nem recomendações médicas individualizadas.
- [x] **Educação Física — expansão:** 96 movimentos, 16 áreas, 7 atalhos por modalidade, três ambientes e biblioteca pública com referências.
- [x] **Educação Física — métodos:** 12 modelos de sessão/campanha além do modo Livre (Full Body, AB, ABC, PPL, circuito, contínuo, alternado, mobilidade, yoga, Pilates, tai chi e artes marciais); 16 progressões de técnica explícitas e prévia de padrões ausentes.
- [ ] **Educação Física — equipamentos reais:** auditar fotos e modelos do site; ampliar inventário, habilidades especializadas e organização de sessões/campanhas conforme a rotina.
- [ ] Para cada domínio, oferecer biblioteca introdutória, intermediária e avançada, referências verificadas, missões independentes e campanhas; criar mestres adicionais quando houver cobertura suficiente para gerar seleções úteis, sem restringir a expansão às áreas listadas.

#### Critérios de aceitação da expansão

- [ ] Pelo menos duas respostas de perfil diferentes geram missões efetivamente diferentes no mesmo mestre, com recomendações justificáveis.
- [ ] Todas as missões propostas têm tarefas executáveis e conteúdo suficiente para começar; prática nova pode requerer treinamento/supervisão adequada; referências são verificadas, identificadas por edição/fonte/trecho relevante e distinguem material de estudo de instruções de execução.
- [ ] O usuário pode revisar, editar, rejeitar, salvar e agendar propostas; reimportar um pacote não duplica definições ou XP, nem modifica execuções concluídas.
- [ ] Cobertura de testes para regras, pré-requisitos, importação, privacidade por conta, idempotência e integração com o motor de XP. A homologação real continua necessária.

## Atualização v0.2 — Companhia e Desempenho

- Novos emblemas e ícones de atributos, habilidades e interações de Game-icons.net, por Lorc e Delapouite (CC BY 3.0, fundo removido e cor adaptada). Ver [créditos](docs/icons.md).
- Desempenho: XP geral e tarefas por dia, missões, dias ativos, atributos/habilidades e medições numéricas pessoais; períodos de 7, 30 ou 90 dias. Os indicadores são derivados dos eventos originais, sem alterar XP.
- Companhia: enviar beijo, abraço, incentivo, mensagem, desafio ou compartilhar título de uma conquista. Atualização manual da linha do tempo; nenhuma mensagem de e-mail ou notificação externa.
- Desafio: o destinatário precisa aceitar; uma instância independente é criada com tarefas e efeitos de XP. Medições, séries, referências e descrições privadas não são copiadas. Recusar não cria missão. Concluir usa as regras de XP existentes.
- A aba Interacoes é criada automaticamente quando um personagem autorizado abre o aplicativo; os cabeçalhos existentes são validados. Não há migração destrutiva ou alteração nas abas existentes.
- O acesso continua restrito a ALLOWED_EMAILS; a interface social só mostra perfis básicos e conteúdo compartilhado entre personagens autorizados. A planilha continua sendo compartilhada entre os dois usuários, com a limitação de privacidade já descrita.
- Para atualizar: git pull, node tests/engine.test.js, clasp status, clasp push e atualize a implantação existente com uma nova versão. Não execute clasp pull sobre a pasta do repositório.

## v0.3 — Criador de personagem low-poly

O emblema emoji foi substituído por um personagem 2D vetorial original, desenhado por camadas e incorporado ao aplicativo. A ficha e a Companhia usam a mesma renderização. O editor oferece 15 controles independentes, com 133 opções somadas: corpo, rosto, pele, cabelo, cor do cabelo, olhos, expressão, pelos faciais, orelhas, traje, duas cores de vestuário, acessório de cabeça, equipamento e cenário.
A prévia muda imediatamente; é possível gerar uma combinação aleatória ou restaurar o padrão. Ao salvar, a configuração é registrada no campo existente `Personagens.avatar` como código versionado `lp1:` de 19 caracteres; o servidor valida cada índice. Emojis e emblemas antigos são exibidos como um personagem padrão até a primeira personalização, sem modificar os IDs, o XP, os eventos ou outras tabelas.
O desenho é local, sem APIs de imagem ou recursos de terceiros. As opções são independentes de gênero. A aparência do aplicativo (10 paletas × 2 modos) continua independente das cores do personagem.

Testes: `node tests/engine.test.js`, `node tests/appearance.test.js`, `node tests/avatar.test.js`.

## v0.4 — Missões com aulas, crônica cooperativa e mentores

- Importar → Biblioteca inicial: 11 missões iniciais (incluindo o registro de caminhada) e tarefas pessoais opcionais, com importação idempotente por personagem. Catálogo público e genérico em [docs/starter-missions.json](docs/starter-missions.json). Não há valores reais de saúde ou dados pessoais.
- Para criar uma aula, cada tarefa aceita `instruction`, `domain` (physical, magic, study, care), `shareTitle` e `materials` (até 8 itens, types text, youtube, link, image, diagram). O YouTube usa ID verificado de 11 caracteres e iframe do domínio youtube-nocookie, carregado após clique. Imagens HTTPS também são carregadas após clique. Não se executa HTML arbitrário. Toda aula permanece no snapshot quando a missão inicia. Desafios não compartilham notas, mídia, medições ou referências privadas.
- O modo físico exige confirmação de adequação antes de registrar o subitem; isso não equivale a liberação médica. Suspeita de hipertensão requer avaliação antes de intensificar exercícios; as missões de cuidado e estudo são alternativas sem esforço físico. Não existe meta de emagrecimento ou prêmio por valor de pressão/peso.
- Pausar sessão registra a tentativa sem eliminar XP já recebido, sem completar ou reiniciar a missão. Mentores originais reagem à conclusão ou pausa voluntária de treino físico/mágico; sem humilhação, sem penalidade, sem incentivo a ultrapassar limites médicos. Os nomes e retratos são personagens originais.
- Companhia agora agrega eventos de início, conclusão de subitens/missões, pausas e criação/edição de registros, ordenados com as interações. Os títulos só aparecem se a missão explicitamente habilitou o compartilhamento; não há valores de medições, nomes de metas ou notas clínicas. Resumos do dia, semana corrente (segunda-feira) e mês corrente são recalculados ao abrir/atualizar a aba. Não há ainda cron agendado.
- A planilha mantém o esquema existente. Eventos adicionais usam tipos activity e attempt, sem XP. Preserve o histórico ao publicar; não é necessário recriar abas.

## v0.5 — Mobile, portal instalável e análises

- **Portal PWA no GitHub Pages:** https://pedromaintenance.github.io/avatar-upgrade/app/ . O endereço do Apps Script é centralizado em `docs/app/config.json`. Ao trocar a implantação, edite apenas `appUrl` e faça commit; o portal busca a configuração pela rede ao abrir, voltar ao primeiro plano ou tocar em Atualizar conexão. O link /exec é um localizador, não uma credencial; o acesso ao jogo continua protegido pela allowlist no servidor. A oficina pública permanece na raiz de Pages.
- Instale pelo Chrome (Android: Instalar app / Adicionar à tela inicial) ou Safari (iOS: Compartilhar → Adicionar à Tela de Início). O portal tem manifesto, ícones PNG de 192 e 512 px e service worker restrito a /app/. Somente os arquivos públicos do portal são armazenados offline. O jogo abre no navegador autenticado, NÃO dentro do PWA; login, registros e alterações exigem conexão. Nenhum token, medição ou dado do jogador é salvo no cache do portal.
- Navegação inferior no celular: Ficha, Missões, Desempenho, Companhia e Mais. Áreas de toque ampliadas, diálogos adaptados ao viewport, margens seguras, formulários e avatares responsivos, sem alteração de dados. Desktop mantém as oito abas.
- Desempenho: Chart.js 4.4.9 (MIT, CDN HTTPS com integridade SHA-384, carregamento sob demanda), ferramentas de toque e valores em tabelas acessíveis (inclusive se a biblioteca falhar). XP acumulado, barras de tarefas com média móvel de 7 dias, radar de XP por atributo, rosca por domínio, missões por dia, horário dos registros, calendário de atividade, ranking de habilidades, séries e histórico privado de medidas numéricas e pressão. Períodos de 7/30/90 dias e comparação com intervalo anterior de igual duração. Horário fixado em America/Sao_Paulo. Não há classificação clínica, metas automáticas de peso/pressão ou recomendação de intensidade. Nenhum dado é enviado a um serviço de análise.
- Testes adicionais: `node tests/analytics.test.js` e `node tests/pwa.test.js`.

Validação local v0.5: Chromium headless, dados simulados e Chart.js com o mesmo arquivo e hash do CDN, oito abas em larguras 320/360/390/430/768/1280 px; sem overflow horizontal da página. Portal testado com service worker online/offline e destino /exec configurado. Instalação real no Android/iOS e login na implantação Google precisam de homologação no dispositivo após publicação.

## v0.6 — Planejamento, Google Agenda e e-mail

- **Planejamento:** agenda diária, semanal e mensal, navegação por datas, agendamento de missão iniciada ou nova execução de modelo. Um compromisso por instância ativa; editar horário não altera XP nem desbloqueios de campanhas. Cancelar o horário preserva a missão e o histórico. Agendamentos de campanhas são feitos nas instâncias, sem mudar o motor de recorrência existente.
- **Lembretes:** antecedência de 30, 60, 120, 480 e 1440 minutos, valor personalizado de 0 a 40320 minutos ou nenhum aviso. O seletor de Agenda é independente do e-mail personalizado. O app usa horário America/Sao_Paulo. Não envia WhatsApp e não usa serviços externos além do Google.
- **Google Agenda:** serviço avançado Calendar v3, autorizado por cada jogador, cria calendário secundário privado AvatarUpgrade no primeiro compromisso sincronizado. A agenda do app é fonte de verdade (não importa edições externas). Alterar data, duração ou pop-up atualiza o mesmo evento; desmarcar sincronização ou cancelar remove somente o evento identificado pelo agendamento. A conclusão mantém o evento marcado e remove os pop-ups. IDs são persistidos antes da inserção e as tentativas de sincronização são explícitas, com status de erro. Não se lê nem altera o calendário principal. O botão Sincronizar pendências retenta operações falhas.
- **E-mail:** em Lembretes, cada jogador precisa ativar o canal na própria sessão. O app cria um único gatilho instalável de aproximadamente 5 minutos e envia apenas para a conta autorizada que o criou. Assunto e primeira frase começam pelo título da missão e horário; corpo HTML com duração, atributo, tarefas ainda pendentes e link para o portal. Nenhum valor de saúde, instrução privada, anexo ou referência é enviado. A conta Google pode exigir nova autorização; o gatilho não garante disparo no minuto exato. A janela de tolerância é 15 minutos após o horário de aviso, limitada ao fim do compromisso; não envia para missão concluída, compromisso cancelado ou campanha sequencial ainda bloqueada. Uma tentativa de envio com resultado incerto não é repetida automaticamente, para evitar duplicação. Cotas do Apps Script continuam aplicáveis.
- **Banco privado:** nova aba Agendamentos criada automaticamente (sem apagar as existentes); preferências do canal e ID do calendário ficam em UserProperties. A planilha continua compartilhada conforme o modelo original; não publicar registros pessoais. O Google Agenda e o e-mail são opcionais, desativados inicialmente.
- **Implantação:** após git pull e clasp push, confira Serviços → Calendar API v3 no Apps Script. Em projetos com Google Cloud padrão do Apps Script, a habilitação do serviço avançado é automática; se estiver vinculado a um projeto Cloud próprio, habilite Calendar API também nele. Publique nova versão na implantação já existente, mantendo Executar como usuário que acessa e o acesso autenticado. Cada jogador deve autorizar os novos escopos. Ative o envio em Lembretes depois. Se o gatilho não puder ser criado na conta convidada, confira o acesso ao projeto de script e as permissões (não compartilhe credenciais). Não publique anônimo.
- **Homologação:** execute `node tests/engine.test.js` e `node tests/planning.test.js`. Os testes usam serviços simulados; Calendar, autorização por usuário, entrega de e-mail e gatilhos reais exigem validação após implantação. Crie um compromisso de teste futuro, marque a Agenda e confira que reagendar atualiza somente um evento; verifique o aviso por e-mail e cancele.

### Revisão da biblioteca física e educativa

O Caminho do Guerreiro contém quatro missões de exercícios identificados (força, aeróbica, mobilidade e abdômen), sem metas obrigatórias de intensidade ou repetições. Os dois cursos fechados de nutrição e educação física incluem diagramas, vídeos e fontes de referência. Os novos registros de repetições são quantidades efetivamente realizadas; XP não depende do número. O Caminho do Guerreiro lista os movimentos convencionais: agachamento livre, flexão no chão, abdominal, polichinelo, pulos e alongamentos. A prática depende de adequação e liberação individual; versões assistidas são opções de biblioteca separadas. Modelos já instalados não são sobrescritos por importação, preservando histórico e personalizações.

## Mestre de Treino (Educação Física)

A aba **Mestre de Treino** abre um questionário por personagem, sem API externa ou IA paga. O perfil de experiência e equipamentos é armazenado na aba do banco, com leitura e escrita limitadas ao personagem pelo app `PerfisTreino`, criada sob demanda. A confirmação de condições para exercício é renovada e não persistida. O perfil não é compartilhado na Companhia.

- 96 movimentos em 16 áreas: calistenia, força, core, aeróbica, mobilidade, equilíbrio, yoga, Pilates solo, tai chi, dança, boxe, Muay Thai, karatê, jiu-jitsu e aparelhos de academia (musculação e cardio), além de caminhada/bicicleta ao ar livre.
- Sete atalhos por modalidade selecionam áreas, não prescrevem uma rotina, frequência ou intensidade. Selecione suas variantes no questionário. Casa: sem aparelhos de academia; academia/site: somente após confirmar equipamentos e supervisão; ao ar livre: caminhada/bicicleta após confirmar percurso seguro e, para bicicleta, equipamento e capacete. Aulas de técnicas novas podem ser criadas mesmo sem equipamento; a execução depende da base, equipamento e declaração atual de prontidão.
- **Método de organização:** escolha Livre, um dos 12 modelos de sessão ou Trilha técnica. Selecione grupos e experiência; Full Body, AB, ABC e PPL elegem uma opção conhecida por padrão (preferências primeiro) e mostram lacunas de equipamento/padrão; a retração escapular sem resistência não é tratada como remada. Circuito sem cronômetro/voltas, aeróbico contínuo e alternado sem HIIT, mobilidade, yoga, Pilates, tai chi, artes marciais. O método **Trilha técnica** oferece 16 percursos: uma missão por movimento, de estudo ou prática, sequenciáveis em campanha fechada. Ex.: flexões, karatê, Pilates, boxe, tai chi e puxadas de academia. O aprendizado não certifica capacidade nem desbloqueia prática automaticamente.
- **Árvore de habilidades físicas:** 44 habilidades opcionais (ramos e técnicas) vinculadas a todos os 96 movimentos. No Mestre de Treino, clique em **Instalar habilidades compartilhadas** para acrescentar as habilidades ausentes; as arquivadas e editadas são preservadas. Novas missões concedem XP na habilidade-base e nas duas habilidades específicas ativas. O catálogo é compartilhado, mas o XP é individual. Não altera missões existentes e não concede XP pela instalação.
- Cada tarefa tem orientação específica e vídeo demonstrativo. O aplicativo não prescreve metas de vídeo nem exige carga, séries, tempo ou repetições. Missões antigas permanecem exatamente como foram salvas; novas seleções geram tarefas atualizadas.
- Experiência por variante: aprender, conhecer mas não praticar com segurança, praticar, preferir, evitar. O motor escolhe no máximo uma variante de cada família de movimento (exceto no método Trilha técnica, que mantém as variantes selecionadas como etapas independentes) e separa aulas teóricas de práticas.
- Prévia e criação de missões pessoais, idempotente para a mesma lista; opção de campanha das sessões (fechada com ordem ou aberta recorrente com intervalo escolhido pelo jogador), além de campanha de estudo fechada. Pré-valida tamanho dos snapshots e preserva edições existentes. Nenhum início ou agendamento automático. Séries/reps são zero (sem meta), XP não depende do desempenho. Vídeos do catálogo são referências de técnica, não prescrições de volume.
- Catálogo extensível em `apps-script/Fitness.gs`. Ao reconhecer os equipamentos do site, ampliar o inventário e as referências. Máquinas novas entram via código. [Biblioteca pública](docs/fitness/index.html) / [JSON](docs/fitness/catalog.json): filtre movimento, modalidade ou ambiente. Para regenerar o catálogo, execute `node scripts/build-fitness-catalog.js`; valide com `node scripts/build-fitness-catalog.js --check` e `node tests/fitness.test.js`.

Após `git pull` e `clasp push`, atualize a implantação web existente. A tabela de perfil é criada quando a aba for acessada; não é necessário reinicializar o banco.

## Piloto — Mestres de Estudo / Mestre de Magia

- **No app:** abra **Mestres de Estudo** (no celular, menu Mais) → Principia Discordia — O Despertar de Éris. Responda aos 9 módulos, escolha estudo ou estudo + prática e gere a prévia. O app cria as missões nativas e a campanha fechada somente após confirmação; não inicia nem agenda automaticamente.
- **Diagnóstico:** cada tema pode estar não estudado, lido, compreendido, estudado/aplicado ou deixado de fora. A introdução é omitida quando apropriado; revisões de competências declaradas concluídas são opcionais. Pré-requisitos ausentes bloqueiam temas dependentes. Não se concede XP por responder ao questionário.
- **Biblioteca piloto:** 9 módulos, até 36 tarefas originais, 19 referências de leitura (contadas por módulo, algumas se repetem); edição online em inglês, atividades em português. As práticas simbólicas são opcionais e não exigem resultados sobrenaturais. A trilha é temática, não uma reprodução integral ou tradução do livro.
- **Manual do Psiconauta:** na mesma aba, selecione o capítulo 1, 2, 3 ou 4. Cada capítulo possui seu próprio questionário e uma campanha; o anterior é recomendado, não exigido. A primeira passagem pode gerar 20 missões e até 80 tarefas. Todas as tarefas remetem à [publicação original de Bluefluke no DeviantArt](https://www.deviantart.com/bluefluke/art/The-Psychonaut-Field-Manual-FOURTH-PDF-EDITION-530005584), com páginas do PDF em inglês. Não são redistribuídos os PDFs nem as traduções. As atividades são adaptações originais para estudo e prática simbólica.
- **Oficina:** [Catálogo público dos Mestres](docs/masters/index.html), [JSON do Principia](docs/masters/principia-discordia.json) e [contrato do catálogo](docs/masters/README.md). No GitHub Pages, o painel fica em `/avatar-upgrade/masters/`. Não contém dados dos jogadores.
- **Motor reutilizável de estudo:** adicionar futuras trilhas via JSON e gerar `StudyCatalog.gs` com `node scripts/build-study-catalog.js`. Verificar `node scripts/build-study-catalog.js --check` e executar `node tests/study-masters.test.js`. A integração do motor de treino existente e a importação automática de catálogos novos pelo app ainda são backlog.
- **Persistência:** tabela `PerfisMestres` criada sob demanda. Perfis por personagem e trilha; usuários não veem o perfil do outro pelo app. Quem possuir acesso direto ao Google Sheets pode ver as linhas da planilha, assim como no restante do projeto. Não são coletados textos de diário.
- **Atualização:** `git pull origin main`, `clasp push` e nova versão da implantação web existente. Não reinicializar o banco; IDs estáveis evitam duplicar campanhas idênticas e preservam XP/snapshots anteriores.


## Biblioteca de Missões e Campanhas — pesquisa e organização

- As abas **Missões** e **Campanhas** têm três visões independentes: Biblioteca (modelos), Em andamento (instâncias pendentes, incluindo as futuras e bloqueadas) e Histórico (concluídas). Cada página contém até 12 registros. Os detalhes do modelo ficam recolhidos; as ações Editar, Iniciar e Agendar continuam disponíveis.
- Busca local por palavras, sem diferenciar caixa ou acentos: encontra títulos, descrições, subitens, instruções, nomes de habilidades e ancestrais, características, atributos e campanhas relacionadas. As campanhas também são encontradas pelas missões que contêm. A classificação usa os domínios e categorias das Habilidades já associadas às tarefas, escolhendo a área principal por frequência; filtros de área consideram todas as áreas, sem duplicar registros.
- Filtros combináveis: área, atributo, habilidade (incluindo descendentes), origem (Biblioteca/Temporada, Mestre de Treino, Mestres de Estudo, personalizada e Companhia), situação ativa/arquivada, campanha associada ou sem campanha, e tipo aberto/fechado em Campanhas. Ordenação A–Z, mais recentes/antigas; agrupamento por área, atributo principal ou origem. As escolhas são mantidas no navegador por personagem, aba e visão, quando o armazenamento local estiver disponível; busca textual e página são temporárias.
- A edição de campanhas inclui busca em cada seletor de missão; uma seleção anterior não é perdida ao pesquisar. Planejamento → Ver missão abre a execução correta, ainda que os filtros anteriores estejam ativos.
- **Registrar caminhada** em Missões cria/reutiliza o modelo pessoal *Caminhada — Registro de distância*, instala a característica numérica privada `walking-distance` (*Distância caminhada*, km) se necessário, abre uma única sessão pendente e apresenta a medição decimal. A característica genérica `distance` permanece intacta. A conclusão utiliza o motor existente, data/hora do registro, XP geral fixo, Constituição e Aeróbica (se a habilidade estiver ativa). Não há meta de quilometragem, tempo ou ritmo; nada é concluído sem inserir e confirmar a medição. Modelo também disponível em Importar. Não é preciso reinicializar nem migrar o banco; nenhum registro existente é modificado.
- Validação: `node tests/library.test.js` + demais testes de regressão. Implantação: `git pull origin main`, `clasp push` e atualização da implantação existente.
