# Manual do jogador — AvatarUpgrade 0.9.5

## 1. Começando

Abra o [portal permanente](https://pedromaintenance.github.io/avatar-upgrade/app/), clique em Entrar na jornada, escolha a conta Google que foi autorizada e confirme as permissões solicitadas. Crie o personagem com nome e classe. A classe é narrativa, não restringe o tipo de atividade nem muda as regras de XP.

No Android, o Chrome pode oferecer Instalar app ou Adicionar à tela inicial. No iOS, Safari → Compartilhar → Adicionar à Tela de Início. O portal é instalável; o jogo abre na implantação autenticada do Apps Script e necessita de conexão. Não há modo de jogar offline. Use Atualizar conexão se o destino estiver desatualizado.

## 2. Ficha, aparência e identidade

A ficha desktop (largura a partir de 960 px) apresenta:

- Agenda de hoje na lateral esquerda: blocos coloridos de duas horas; períodos anteriores recolhidos no topo. O período atual é destacado.
- Avatar, nome, classe, nível geral, barra de XP, totais e ações de personalização/medição.
- Seis atributos e radar por nível atual; principais habilidades (Top 10/20) e radar das principais habilidades por nível.
- Indicadores de XP, missões concluídas, tarefas realizadas e dias ativos no período de 7, 30 ou 90 dias, com comparação quando aplicável.
- Missões em andamento com progresso, horário e atalhos para continuar/agendar; cardápio de missões/campanhas por categoria e pesquisa.

No mobile e tablet (larguras inferiores a 960 px), a ficha tem três visões:

- **Hoje:** personagem compacto, registrar medição, até três missões em andamento com acesso às demais, indicadores.
- **Evolução:** atributos, progressão, ranking e gráficos de nível.
- **Cardápio:** modelos ativos de missões e campanhas, categorias expansíveis e busca.

A agenda do dia é recolhida por padrão e continua acessível acima do conteúdo. A navegação inferior oferece Ficha, Missões, Desempenho, Companhia e Mais (demais abas). Os painéis desktop correspondem a seletores de conteúdo móvel; alterná-los não apaga respostas de questionários. Os cards são compactos e os controles de toque mantêm tamanho apropriado.

**Personalizar personagem:** 15 controles com 133 opções somadas de formas/cores/acessórios/cenários, escolha independente de gênero, prévia, aleatorizar, restaurar e salvar. Persistência do avatar em formato `lp1:`. Em Aparência, escolha 10 paletas (Sangue & Obsidiana, Solar, Bosque Ancestral, Azul Abissal, Arcano, Prata Lunar, Oceano, Rosa de Espinhos, Âmbar & Brasas e Terra Antiga), cada uma com modo claro e escuro. A aparência é local ao navegador; o avatar pertence ao personagem. A marca oficial E2 é o capuz vermelho com rosto/seta em espaço negativo.

## 3. Como XP funciona

Cada missão é um modelo; iniciar cria instância com snapshot imutável da definição naquele momento. Conclua subitens registrando o que realizou. Desde a v1.1.4, o botão **Concluir** nos cartões de missões ativas e **Concluir todas** na missão aberta registram todos os subitens ainda pendentes em uma única operação. Confirme que foram realizados; se houver medições ou séries, preencha o formulário único. Ações de conclusão não aparecem para execuções concluídas, canceladas ou bloqueadas. O registro individual continua disponível. Valores padrão configuráveis no banco:

| Dificuldade | Multiplicador | XP específico por efeito com base 20 |
|---|---:|---:|
| Muito fácil (MF) | 0,25 | 5 |
| Fácil (F) | 0,5 | 10 |
| Média (M) | 1 | 20 |
| Difícil (D) | 1,5 | 30 |
| Muito difícil (MD) | 2 | 40 |

- Cada tarefa tem ao menos um efeito de atributo e pode ter efeitos de habilidade. Não há XP automático para ancestrais na árvore.
- A missão concluída concede 100 XP geral uma única vez. Completar uma tarefa repetidamente na mesma instância não duplica XP.
- Nível inicial 1. Desde a v1.1.3, o custo para avançar do nível N é `ceil(base × 1,35^(N−1))` (base padrão 100 XP). Os limiares acumulados são 0, 100, 235, 418, 665, 998, 1447… XP. O XP de atributos/habilidades é independente do XP geral. O nível é calculado a partir do XP acumulado, sem excluir registros; o progresso considera o intervalo entre os limiares atual e seguinte.
- Campanhas não concedem XP geral extra. Medições avulsas e criação de conteúdo não concedem XP.
- Pausar sessão registra a tentativa, preserva o progresso e não exige compensação. Metas de saúde, cargas, repetições e valores individuais não são critérios de prêmio.

## 4. Missões e campanhas

As abas têm três visões (Biblioteca, Em andamento, Histórico), contadores, até 12 registros por página, busca sem acentos/caixa, filtros por área, situação, atributo, habilidade, origem, campanha e tipo quando aplicável; agrupamento por área, atributo ou origem e ordenação. Abra Detalhes para ver subitens e materiais. Inicie, edite ou agende a execução. Editar um modelo não reescreve a execução já iniciada.

Em uma tarefa, os materiais podem ser instruções, texto, links, YouTube, imagens e diagramas disponíveis no catálogo; mídias são carregadas sob demanda. Registre as medições e séries solicitadas; ao completar uma missão ou campanha, o sistema também solicita as medições daquele nível, quando configuradas. Tarefas físicas exigem confirmação de adequação; interromper ou escolher estudo é permitido.

Campanha fechada: execute as missões em ordem. Campanha aberta: as atividades do ciclo não precisam seguir sequência; um novo ciclo torna-se disponível após o intervalo contado desde a conclusão do anterior. O próximo ciclo é gerado na atualização dos dados do app. Arquivar modelo impede novas iniciações/ciclos aplicáveis e não apaga histórico.

**Registrar caminhada:** cria/reutiliza a missão pessoal de distância e a característica `walking-distance` (km); registra a distância efetivamente realizada, sem meta ou intensidade imposta.

## 5. Desempenho e medições

**Desempenho:** gráfico pessoal de medições no topo; filtros independentes dos indicadores do jogo: característica, períodos 7/30/90/180/365 dias, todo histórico ou intervalo personalizado; gráfico linha, área, barras, pontos, radar por dia da semana, pizza ou mapa de calor (frequência por horário); agrupamento por registro, dia, semana ou mês; média/mínimo/máximo/último, horário, séries e filtros específicos de pressão. Pizza e heatmap mostram frequência, não intensidade nem classificação de saúde.

Os gráficos de séries temporais continuam do mais antigo ao mais recente. Em **Ver valores** (e na tabela de fallback) os períodos com datas estão do mais recente ao mais antigo; categorias, dias da semana e faixas de horário mantêm a ordem lógica. Pressão sistólica e diastólica permanecem alinhadas na mesma linha.

Abaixo: XP acumulado, tarefas e média móvel de 7 dias, XP por atributo, distribuição de tarefas por área, missões por dia, horários de registro, calendário de atividade, ranking de XP por habilidade e somas de séries/repetições. Indicadores de 7/30/90 dias; dados em horário de Brasília. Dias sem registro não equivalem a falta de esforço. No mobile, escolha o gráfico de desempenho no seletor e expanda os filtros de medições quando precisar.

**Registrar medição:** ação na Ficha ou em Medições. Mostra as três últimas medições, valores, detalhes, atalhos de novo registro e busca pelas características. Em Medições, use Características/Histórico no celular ou painéis lado a lado no desktop. Crie tipos numérico, pressão, data e texto; o tipo de um registro existente não pode ser mudado. Metas pessoais apenas para características numéricas. Idade é derivada da data de nascimento. Pressão arterial exige sistólica/diastólica, aferição caseira ou profissional, aparelho eletrônico de pulso, eletrônico de braço com manguito ou manual com manguito e braço esquerdo/direito. Registros antigos continuam válidos e podem aparecer como não informado nos filtros. Não se trata de diagnóstico, aconselhamento médico, prescrição ou orientação de esforço.

## 6. Companhia

Escolha o outro personagem autorizado e envie beijo, abraço, incentivo, mensagem, desafio ou compartilhamento de conquista. Desafios exigem aceite: a execução do destinatário é independente e pode ser recusada. O título e os subitens/efeitos necessários são compartilhados; notas, medições, séries e referências privadas não são copiadas.

A linha do tempo combina interações, início/conclusão de missões, subitens, pausas e mudanças de catálogo/personagem. Títulos de missão dependem da opção explícita de compartilhamento. A crônica calcula XP, tarefas e missões de hoje, semana corrente ou mês corrente ao abrir/atualizar. Não envia resumos automaticamente em horários fixos. Mentores lúdicos dão feedback em atividades físicas ou mágicas sem retirar XP ou impor esforço.

Lembretes → Notificações de Companhia permite desativar/ativar e-mails de interações, independentes do canal de missões. Por padrão, Companhia está ativa; mensagem e detalhes ficam no jogo. No celular, alterne Companhia/Linha do tempo.

## 7. Planejamento e lembretes

Clique em um bloco de duas horas ou use Agendar missão. Escolha execução iniciada ou nova execução, data/hora e duração. Edite ou cancele o horário sem apagar XP. Campanhas são agendadas por instância. Planejamento tem Dia, Semana e Mês; no mobile, escolha um dia no calendário compacto para mostrar seus compromissos. A lista Sem horário encontra missões pendentes sem agendamento.

O Google Agenda é opcional: marque sincronização e escolha antecedência do pop-up. O app cria e mantém seu calendário secundário AvatarUpgrade, não importa alterações externas. O e-mail de compromisso é independente e deve ser ativado por cada jogador em Lembretes. Antecedências: 30, 60, 120, 480, 1440 minutos, personalizada de 0 a 40320 ou nenhuma. O gatilho é aproximado, não um alarme crítico. Em caso de falha, veja os status e use Sincronizar pendências.

## 8. Mestres

**Mestre de Treino:** escolha ambiente (casa, academia ou ar livre), recursos, áreas, modalidade e método. Responda experiência por movimento e condições de prática. Gere prévia de treinos e aulas; escolha o que criar. Há 96 movimentos, 16 áreas, 7 atalhos por modalidade, modo Livre, 12 métodos de organização e 16 trilhas técnicas; 44 habilidades opcionais podem ser instaladas. Condições atuais de prática não são persistidas. Sem confirmação adequada, somente estudo; não teste sua capacidade para responder. Nada é iniciado nem agendado automaticamente. Métodos não são prescrição de volume, carga, intensidade ou frequência.

**Mestres de Estudo:** escolha uma das cinco trilhas atuais (Principia Discordia, 9 módulos; Manual do Psiconauta, quatro capítulos, 20 níveis no total). Responda por tema, indique revisão/modo de estudo, veja prévia e crie as missões e campanha fechada. Pré-requisitos são verificados; respostas não concedem XP. Os exercícios simbólicos são voluntários, sem promessa de resultados sobrenaturais. No celular, use Configuração/Questionário.

## 9. Habilidades, importação e edição

Habilidades: grupos por categoria, pesquisa por nome/categoria/atributo, indicador de XP e níveis, editar e criar ramificações. As categorias recolhem no celular e a busca mostra resultados. O catálogo é compartilhado entre jogadores autorizados; a XP é individual. Características também são catálogo compartilhado; valores e metas são pessoais na interface.

Importar: selecione modelos da biblioteca/temporada ou cole JSON de missão, campanha ou habilidade. Revise antes de salvar; importação de modelos predefinidos é idempotente por IDs estáveis. JSON personalizado cria uma definição revisável, não inicia nem agenda nada. Conteúdo pessoal não deve ser enviado para a oficina pública ou GitHub. A [documentação de conteúdo](content-v0.9.5.md) apresenta os contratos.

## 10. Se algo não funcionar

Veja [operação e solução de problemas](operations-v0.9.5.md). Em acesso negado, confirme a conta/allowlist e o compartilhamento da planilha; em portal antigo, use Atualizar conexão. Se o ícone do PWA não atualizar após publicação, o sistema operacional pode manter o atalho antigo. Relate aba, dispositivo, largura aproximada, passos e erro sem expor medições, e-mails ou credenciais.
