# Roadmap — evolução após a v1.0

**Planejamento aberto.** Itens abaixo são propostas/backlog, não compromissos de prazo nem funcionalidades entregues. A prioridade final é definida pelo mantenedor.

## Prioridade 1 — estabilidade e homologação contínua

- [ ] Homologação em desktop e mobile, Android/iOS, claro/escuro, duas contas autorizadas e conta não autorizada.
- [ ] Validação real de e-mails, lembretes, Google Agenda, quotas, recuperação e consentimento OAuth.
- [ ] Backup/restore documentado e ensaiado em ambiente de teste; revisão de permissões e privacidade de dados compartilhados.
- [ ] Corrigir defeitos de navegação, acessibilidade, cache, overflow e fluxos críticos; manter testes automatizados completos.
- [ ] Completar a homologação real registrada em [QA](docs/qa-v0.9.5.md), mesmo após a promoção aprovada para 1.0. Não confundir schema v1 com versão do produto.

## Prioridade 2 — experiência do jogador

- [ ] Árvore visual de habilidades interligadas, explorável por ramos, com pré-requisitos configuráveis sem alterar XP histórico.
- [ ] Rotinas recorrentes, favoritas, modelos personalizados, melhor agenda interativa (arrastar/soltar desktop e equivalente por toque).
- [ ] Objetivos cooperativos, missões conjuntas e calendário compartilhado opcional, com consentimento e isolamento de dados.
- [ ] Inventário de objetos/conquistas e metas de longo prazo; não premiar peso, pressão ou esforço potencialmente inadequado.
- [ ] Histórico/relatórios pessoais exportáveis e análises descritivas adicionais; melhorar gráficos e filtros sem diagnósticos automáticos.
- [ ] Avaliar integração leve com ferramentas externas de estudo e criação; simulados, flashcards e revisão espaçada ficam fora do escopo principal do AvatarUpgrade.

## Prioridade 3 — Mestres e bibliotecas

- [ ] Motor comum de Mestres Mecânicos (treino/estudo hoje são motores distintos), contratos versionados e importação em lote revisável.
- [ ] Questionários por conhecimento, experiência, interesse, materiais, disponibilidade e limites; recomendações determinísticas explicáveis, sem inferir aptidão pelo XP.
- [ ] Expansão de Magia (obras e práticas simbólicas apropriadas), Humanidades (arqueologia, antropologia, história, sociologia), Engenharia, Ciências, Música/Arte, Idiomas, Educação Física, Vida prática e cuidados.
- [ ] Mais referências e currículos verificados, níveis introdutórios/avançados, revisão, aplicação, projetos e exercícios originais.
- [ ] Evoluir catálogo de treino e inventário de equipamentos; separar conhecimentos/prática/segurança, sem prescrição automática.
- [ ] Oficina de desenvolvimento com validação por pacote, cobertura de fontes, revisão, importação/exportação de definições genéricas e deduplicação; nunca publicar perfis, resultados pessoais ou dados de saúde.

## Critérios de qualidade operacional para novas versões

1. Fluxos essenciais aprovados em uso real com checklist de QA registrado.
2. Nenhum defeito crítico conhecido que comprometa acesso, privacidade, XP, dados ou execução das tarefas.
3. Backup e recuperação ensaiados; fronteiras de privacidade entendidas por quem acessa a planilha.
4. Documentação de operação, contratos e funcionalidades coerente com código; regressão automatizada passando.
5. Decisão do mantenedor sobre o escopo final e o momento de lançamento. A promoção 1.0 foi aprovada; a homologação operacional não é presumida.

A arquitetura atual tem limitações de escala, cotas, planilha compartilhada, integrações Google e jogo online. A decisão de redesenhar infraestrutura/segurança deve ser baseada em requisitos reais, e não em promessas de features.
