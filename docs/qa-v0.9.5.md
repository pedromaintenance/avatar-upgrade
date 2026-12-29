# Qualidade, testes e homologação — AvatarUpgrade 0.9.5

## Escopo da verificação

Data: 28/12/2026. Código do aplicativo verificado: commit [645fe3f](https://github.com/pedromaintenance/avatar-upgrade/commit/645fe3f88a8fd0b33920ef62b6ecea6872732a05); a consolidação desta release atualiza documentação, URL de implantação e os quatro adaptadores de testes antigos, sem alterar regras de runtime. Os arquivos foram obtidos do repositório e conferidos por SHA. Execução com Node.js v24.24.0.

14 arquivos de testes passaram após sincronizar os adaptadores de teste analytics, appearance, avatar e library com o bootstrap atual (setupAppearance, setupDayRail, load). Antes da correção, esses quatro testes falhavam ao executar rotinas de inicialização que requerem DOM real em seus ambientes simulados. A correção não removeu as asserções de negócio. Os dois geradores passaram em modo --check. Logs de falha de envio/sincronização em cenários de erro de engine/planning são esperados e não indicam falha da suíte.

## Matriz automatizada

| Teste | Cobertura principal | Resultado |
|---|---|---|
| analytics | Recorte temporal, timezone, XP, áreas, horas, séries, pausas | PASS |
| appearance | 10 paletas × 2 modos, 100 verificações de contraste de tokens, persistência | PASS |
| avatar | 15 controles, 133 opções, formato, SVG, editor e compatibilidade legada | PASS |
| chart-values-order | Tabelas temporais invertidas, séries alinhadas, gráfico/categorias preservados | PASS |
| day-rail | Blocos, fuso, rollover, grupos, escape, agendamento, mobile recolhível | PASS |
| desktop-workbench | Painéis, filtros, busca, navegação mobile, preservação de campos | PASS |
| engine | XP, snapshots, idempotência, privacidade, desafios, e-mails de Companhia, materiais, mentores, séries, medições | PASS |
| fitness | 96 movimentos, métodos, perfis, habilidades, prévia, pré-requisitos, integração | PASS |
| home-dashboard | Ficha, indicadores, radar de níveis, cardápio, ranking, gráficos, três visões mobile | PASS |
| library | Caminhada, isolamento, filtros, ordenação, busca, paginação, seletor de campanha | PASS |
| measurement-explorer | Medições recentes, filtros, séries, agregação, gráfico e frequência | PASS |
| planning | Agendamento, calendário, e-mail, idempotência, cancelamento, privacidade | PASS |
| pwa | Manifesto, PNG real, validação URL, escopo e cache | PASS |
| study-masters | Cinco trilhas, perfis, pré-requisitos, prévia, importação, isolamento | PASS |
| build-fitness-catalog --check | 96 movimentos, 16 áreas, catálogo publicado consistente | PASS |
| build-study-catalog --check | 5 trilhas, catálogo e índice gerados consistentes | PASS |

Reproduza com o comando de suíte completa no [README](../README.md). Os testes são independentes de npm, simulam Google/DOM e não são E2E da implantação.

## Homologação em ambiente real (checklist)

O usuário confirmou que a versão mobile anterior à correção de ordenação ficou ótima. Isso é feedback de usabilidade, não homologação formal de todos os fluxos. A v0.9.5 ainda precisa de verificação sistemática:

- [ ] Abrir o portal, instalar/abrir no Android e iOS, conferir ícone E2; trocar configuração e confirmar destino sem reinstalar.
- [ ] Entrar com dois jogadores autorizados e tentar conta não autorizada; verificar a separação de registros, metas e perfis no app.
- [ ] Desktop 1280/1440/1920 px: ficha, agenda, cardápio, navegação, atalhos, painéis de todas as abas sem sobreposição.
- [ ] Mobile 320/360/390/430 px e tablet: três visões da Ficha, menu Mais, safe areas, zoom, campos, scroll, toque, teclado e filtros em claro/escuro.
- [ ] Criar missão e campanha de teste; agendar, concluir tarefa, repetir confirmação, conferir XP, bloqueio/recorrência, pausa e snapshot.
- [ ] Medição fictícia em ambiente de teste: registrar pressão com tipo/dispositivo/braço, outra numérica, conferir três recentes, datas descendentes em Ver valores, gráficos ascendentes e filtros/agrupamentos. Não inserir valores fictícios no histórico real.
- [ ] Trocar tipos de gráficos e simular CDN indisponível; confirmar fallback de tabelas e ausência de overflow.
- [ ] Enviar interação e desafio de teste; aceitar/recusar, verificar e-mail ligado/desligado, sem dados privados e sem dupla recompensa.
- [ ] Planejar compromisso futuro; testar edição e cancelamento, sincronização, pop-up, e-mail e status em ambas as contas; não depender da exatidão do minuto.
- [ ] Criar trilhas de estudo e treino com dois perfis distintos em ambiente de teste; verificar prévia, lacunas, reimportação e que nada inicia automaticamente.
- [ ] Validar backup e recuperação em uma cópia privada, sem apagar a base usada pelos jogadores.

Antes de v1: registrar resultados por dispositivo/conta, evidências anonimizadas e defeitos, priorizar falhas de segurança/progresso, confirmar recuperação e executar regressão completa. Aprovação explícita do mantenedor necessária; 0.9.5 continua pré-v1.
