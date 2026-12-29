# Conteúdo e contratos JSON — AvatarUpgrade 0.9.5

A oficina pública e o ChatGPT auxiliam na criação de definições; a execução autenticada, a validação final e os registros ficam no jogo. Revise a qualidade e segurança das tarefas antes de importar.

## 1. Modelo de missão

Exemplo fictício válido, sem dados privados:

```json
{
  "titulo": "Organização — Revisar uma lista",
  "descricao": "Rever prioridades e registrar o próximo passo.",
  "atributo": "SAB",
  "referencias": "",
  "ativo": true,
  "measurements": [],
  "tasks": [
    {
      "title": "Identificar três prioridades",
      "instruction": "Leia a lista e identifique ações concretas que podem ser retomadas.",
      "domain": "study",
      "shareTitle": false,
      "effects": [
        {"type": "attribute", "id": "SAB", "difficulty": "M"}
      ],
      "measurements": [],
      "sets": 0,
      "reps": 0,
      "materials": [
        {"type": "text", "title": "Exercício", "text": "Escreva uma proposta de ação para cada prioridade."}
      ]
    }
  ]
}
```

Campos: título, descrição, atributo principal (FOR, DES, CON, INT, SAB, CAR), referências e estado. Tarefas: 1–100, cada uma com título, instrução opcional, domínio, efeitos, materiais, medições opcionais e séries/repetições quando necessárias. IDs das tarefas são gerados pelo servidor. Efeitos type attribute/skill, ID válido ativo e dificuldade MF/F/M/D/MD, sem duplicação por tipo/ID e pelo menos um atributo; se omitidos, o servidor sugere o atributo principal com dificuldade M. `measurements` é lista de IDs existentes da característica. `shareTitle` requer opção explícita; título de missão é compartilhado quando todas as suas tarefas permitem.

Domínios reconhecidos incluem physical, magic, study, care (e classificação genérica quando não identificado). Tarefas de prática física exigem confirmação de adequação; não impor metas de perda de peso, intensidade, repetição ou saltos. Crie ações observáveis; descreva o material e evidência proporcional em vez de exigir que o jogador invente a tarefa. Não copiar livros protegidos nem prometer resultados clínicos ou sobrenaturais.

## 2. Materiais

Até oito por tarefa:

| type | Campos | Observações |
|---|---|---|
| text | title, text | Texto até 3000 caracteres, sem HTML arbitrário executável |
| youtube | title, videoId | ID de 11 caracteres; iframe youtube-nocookie carregado por clique |
| link | title, url | HTTPS, referência verificável |
| image | title, url | HTTPS, carregamento por clique |
| diagram | title, diagram | squat, wall_push, crunch, step_jack, shoulders, calf |

Um link válido estruturalmente não garante que o material esteja disponível, correto ou licenciado. Confirme fontes, edição e autor antes de publicar. Evite links que exponham identificação, registros de saúde ou dados privados. Mídias de terceiros podem observar acesso quando abertas.

## 3. Campanhas e habilidades

Modelo de campanha: titulo, descricao, atributo, tipo (open/closed), intervalo_dias (1–365 para open; fechado ignora), missions (IDs de 1–30 modelos pessoais ativos distintos), measurements (IDs), ativo. No app, em Campanhas, é possível buscar e criar missões dentro do editor. IDs dependem do catálogo real da conta; não invente IDs. Campanhas fechadas são sequenciais; abertas não agendam ciclos em datas fixas.

Modelo de habilidade: nome, categoria, atributo_sugerido, pai_id (opcional, existente e sem ciclos), descricao, ativo. Catálogo compartilhado; para usar efeito de habilidade utilize seu ID real obtido na interface/oficina. O ramo pai não ganha XP automaticamente. Características são cadastradas pela interface; cada uma tem tipo, nome, unidade, status; valores ficam em eventos privados.

**Importar:** cole um objeto JSON individual na aba Importar e selecione Revisar missão/habilidade/campanha. O app remove ID do objeto importado e abre o editor; revise antes de salvar. A oficina tem validação básica, o servidor valida os dados. A importação manual de JSON não é sincronização bidirecional, atualização em lote ou deduplicação universal. Os pacotes iniciais e mestres próprios usam IDs estáveis para reimportação idempotente, preservando edições e snapshots existentes.

## 4. Biblioteca inicial

O runtime inclui 64 modelos de missão (63 sementes mais caminhada) e 16 modelos de campanha, distribuídos por escolas e temas. Os totais disponíveis por jogador variam com instalação e personalização. [starter-missions.json](starter-missions.json) é o recorte público inicial de 11 modelos, **não** espelha a biblioteca interna completa; a fonte efetiva atual é STARTER_MISSIONS/STARTER_CAMPAIGNS em Code.gs. Não reimporte os modelos antigos para sobrescrever personalizações.

## 5. Catálogo de treino

Fonte: Fitness.gs, 96 movimentos, 16 áreas, 44 habilidades opcionais, 12 métodos estruturados além do Livre, 16 trilhas técnicas e atalhos por modalidade. Perfil responde ambiente, equipamento e experiência. Regras determinísticas mostram alternativas e lacunas; não derivam aptidão pelo XP. Exposição a prática nova não é liberada por responder ao questionário. Os materiais de estudo ficam nas tarefas. A prévia antecede a criação e não inicia nem agenda automaticamente.

Regenerar versão pública após editar Fitness.gs:

```bash
node scripts/build-fitness-catalog.js
node scripts/build-fitness-catalog.js --check
node tests/fitness.test.js
```

Arquivos: [catálogo JSON](fitness/catalog.json), [biblioteca navegável](fitness/index.html).

## 6. Catálogo de estudo

Fonte: JSON por trilha em docs/masters. Contrato [v1](masters/README.md) inclui schemaVersion, id estável, revision, master/title, atributo, edição/fonte, domínio de prática, tópicos, habilidades, pré-requisitos e referências. O gerador valida IDs/ordem/links, emite StudyCatalog.gs e catalog-index.json. O runtime tem cinco trilhas: 9 módulos de Principia Discordia e quatro capítulos do Manual do Psiconauta, 20 níveis no total. Questões e atividades são originais e não reproduzem obras integrais. Os perfis são privados no app.

```bash
node scripts/build-study-catalog.js
node scripts/build-study-catalog.js --check
node tests/study-masters.test.js
```

Não editar o arquivo gerado manualmente. Para novas trilhas, baseie-se no [exemplo](masters/principia-discordia.json); dê revisão/identificadores consistentes e verifique prévia com respostas distintas. O motor comum de todos os domínios (treino e estudo) ainda não está unificado; importação dinâmica de um mestre inteiro é backlog.
