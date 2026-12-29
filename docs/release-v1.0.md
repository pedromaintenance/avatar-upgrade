# AvatarUpgrade 1.0.0 — lançamento

28/12/2026 · Primeira versão principal, aprovada pelo mantenedor. Esta nota complementa os manuais da 0.9.5: [jogador](manual-v0.9.5.md), [arquitetura](architecture-v0.9.5.md), [operação](operations-v0.9.5.md), [conteúdo](content-v0.9.5.md) e [QA](qa-v0.9.5.md).

## Direção do produto

AvatarUpgrade acompanha atividades reais e as converte em experiência e histórico. O aplicativo permite agendar, executar/registrar e acompanhar resultados; não exige que o estudo ou a produção aconteça dentro dele. ChatGPT, editores, IDEs, motores de jogos e ferramentas artísticas podem ser usados externamente. Os mestres e conteúdos anteriores permanecem disponíveis. Não foram adicionados flashcards, LMS ou exportação de personagem/integração com outro app nesta versão.

## Biblioteca inicial

82 modelos de missão (64 anteriores + 18 novos), 19 modelos de campanha (16 anteriores + 3 novas). Na aba **Importar**, selecione as escolas e modelos desejados. Eles entram na biblioteca pessoal de Missões/Campanhas, onde podem ser editados, usados isoladamente ou agendados. Nada inicia automaticamente; não há tarefas obrigatórias de estudo ou material embutido para estes modelos.

### Produção de software

| Missão | Subitens |
|---|---|
| Software — Produzir uma funcionalidade | Definir e produzir; Verificar a entrega |
| Software — Projetar arquitetura | Desenhar a solução |
| Software — Redesenhar interface | Produzir e avaliar a interface |
| Software — Testar e homologar | Executar testes |
| Software — Publicar uma versão | Consolidar alterações; Validar; Publicar; Atualizar documentação |
| Software — Documentar projeto | Produzir documentação |
| Software — Produzir com assistência de IA | Produzir e validar uma entrega com IA |
| Software — Praticar programação | Programar diretamente |

### Desenvolvimento de jogos

| Missão | Subitens |
|---|---|
| Jogos — Desenvolver uma mecânica | Prototipar e experimentar |
| Jogos — Construir um mapa | Construir e percorrer |
| Jogos — Criar personagem | Definir e produzir o personagem |
| Jogos — Escrever narrativa | Escrever e revisar |
| Jogos — Realizar playtest | Jogar, observar e registrar |
| Jogos — Integrar uma versão jogável | Integrar e verificar uma build |

### Desenho e ilustração

| Missão | Subitens |
|---|---|
| Desenho — Produzir esboços | Esboçar à mão ou com ferramentas digitais de desenho |
| Desenho — Criar uma ilustração | Construir a ilustração |
| Arte — Desenvolver conceito visual | Explorar e selecionar uma proposta |
| Desenho — Finalizar uma obra | Refinar e finalizar |

### Campanhas fechadas opcionais

- **A Oficina do Arquiteto:** Projetar arquitetura → Produzir uma funcionalidade → Publicar uma versão.
- **A Forja dos Mundos:** Desenvolver uma mecânica → Construir um mapa → Integrar uma versão jogável → Realizar playtest.
- **O Ateliê do Artífice:** Desenvolver conceito visual → Produzir esboços → Criar uma ilustração → Finalizar uma obra.

Campanhas preservam modelos pessoais existentes, não iniciam sessões na importação e seguem o motor de sequência já existente. A edição continua opcional.

## Habilidades e XP

O registro de produção com IA credita Produção Assistida por IA, e não Programação. A missão de programação direta exige escrever, alterar ou depurar código pessoalmente. Concepção Visual permite IA; Desenho/Ilustração pressupõem execução manual. A criação de jogos tem um ramo separado de Produção de Jogos, sem pressupor programação. Como nas missões anteriores, XP específico acompanha subitens concluídos; XP geral fixo é concedido na conclusão da missão (valor padrão de configuração: 100). Não há XP por importar ou apenas agendar.

Novas habilidades do catálogo:

| Habilidade | Categoria | Pai |
|---|---|---|
| Produção de Software | Tecnologia | — |
| Arquitetura de Software | Tecnologia | Produção de Software |
| Design de Interfaces | Tecnologia | Produção de Software |
| Qualidade de Software | Tecnologia | Produção de Software |
| Documentação de Software | Tecnologia | Produção de Software |
| Produção Assistida por IA | Tecnologia | Produção de Software |
| Produção de Jogos | Jogos | — |
| Game Design | Jogos | Produção de Jogos |
| Level Design | Jogos | Produção de Jogos |
| Design de Personagens | Jogos | Produção de Jogos |
| Narrativa de Jogos | Jogos | Produção de Jogos |
| Playtest | Jogos | Produção de Jogos |
| Ilustração | Arte | Desenho |
| Concepção Visual | Arte | — |

A instalação de habilidades é aditiva e sob demanda, em conjunto com a importação dos modelos que as referenciam e sob o lock do script. Habilidades pais ausentes são criadas primeiro; modelos repetidos não são duplicados. Habilidades existentes (inclusive nomes personalizados) e XP não são modificados. Se uma habilidade diretamente referenciada estiver arquivada, restaure-a antes de importar. Os catálogos de habilidades continuam compartilhados; as missões são pessoais. Nenhuma migração de cabeçalhos ou alteração de esquema.

O [catálogo criativo JSON](creative-production.json) é espelho das definições nativas em Code.gs e referência de manutenção, não um pacote genérico para importar integralmente na oficina. Testes verificam paridade e integridade.

## Verificação

- 15 testes Node.js passaram (os 14 anteriores e o novo creative-production).
- Ambos os verificadores de catálogo (fitness e study) passaram.
- A nova suíte verifica a paridade JSON, IDs, migração idempotente da base, importação individual e campanhas, ausência de XP automático, separação de XP de IA versus programação, personalizações, habilidades arquivadas e isolamento.
- Testes executados com Node.js 24.24.0 e serviços simulados; não equivalem à homologação de OAuth, permissões reais, dispositivos, e-mails, Google Agenda ou restauração de backups. O checklist anterior permanece válido.

## Implantação

Na pasta local, `git pull origin main`, `clasp.cmd status` e `clasp.cmd push`. Atualize a implantação existente no Apps Script, mantenha as permissões anteriores e valide com as duas contas. Se gerar URL novo, atualize `docs/app/config.json` no GitHub. O portal mantém o destino anterior até essa atualização. Não é necessário reinstalar o PWA nem reinicializar a planilha para a nova biblioteca.

Por segurança, não compartilhe automaticamente dados pessoais ou medições com futuras aplicações. A interoperabilidade do avatar pode ser avaliada posteriormente por exportação explícita de dados selecionados, sem tocar no histórico privado.
