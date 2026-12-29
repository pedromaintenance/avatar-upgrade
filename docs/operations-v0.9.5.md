# Operação, implantação e recuperação — AvatarUpgrade 0.9.5

## 1. Estrutura de ambientes

- Código e catálogos genéricos: repositório GitHub, branch main.
- Jogo: projeto Google Apps Script com implantação web autenticada.
- Banco: planilha Google privada, separada do GitHub.
- Portal e oficina: GitHub Pages publica exclusivamente a pasta docs/ via GitHub Actions. A oficina é pública; não use como depósito de dados privados.

## 2. Instalação inicial (apenas se criar outro ambiente)

1. Instale Git e Node.js, depois `npm.cmd install -g @google/clasp` no PowerShell Windows. Confirme `git --version`, `node -v`, `clasp.cmd -v`.
2. Faça login com `clasp.cmd login` e habilite a Apps Script API em https://script.google.com/home/usersettings na conta correta. Não copie tokens ou códigos OAuth para chat, logs ou Git.
3. Clone `https://github.com/pedromaintenance/avatar-upgrade.git` ou utilize sua cópia existente; na raiz do repositório configure **localmente** `.clasp.json`:

   ```json
   {
     "scriptId": "ID_DO_PROJETO_APPS_SCRIPT",
     "rootDir": "apps-script"
   }
   ```

   O Script ID está em Configurações do projeto, não é o ID da planilha nem o identificador do link /exec. Não faça commit de .clasp.json, .clasprc.json, .env ou arquivos de credenciais. Confira `git status` e `clasp.cmd status` antes de enviar. Para um projeto já clonado com clasp, não refaça clone sobre arquivos existentes.

4. Crie/identifique uma planilha privada e configure Propriedades do Script no editor Apps Script: `SPREADSHEET_ID` = ID da planilha; `ALLOWED_EMAILS` = e-mails autorizados separados por vírgulas. Não use o link de compartilhamento público.
5. Com o usuário proprietário autorizado na allowlist, execute `initDatabase` no editor. Autorize e confira “Banco validado”. O método cria abas faltantes e valida cabeçalhos, não recria um banco preenchido. Não execute rotinas de inicialização para limpar dados.
6. Compartilhe a planilha apenas com os usuários autorizados que precisam escrever, como editores, com consentimento sobre acesso direto ao banco. O modelo atual requer permissões da própria conta. Não compartilhe senhas nem credenciais; mantenha o projeto de código sob controle do mantenedor.
7. Confira dependências do manifesto: Calendar v3. Em projeto Cloud padrão a integração usa a configuração do Apps Script; se houver projeto Cloud próprio, habilite a Calendar API nele e confirme consentimento OAuth.
8. Implantar → Nova implantação → Aplicativo da Web → Executar como **usuário que acessa** → acesso para **qualquer pessoa com conta Google**, não acesso anônimo. Mantenha a allowlist. Não mude para execução como proprietário para tentar corrigir uma restrição de autorização.
9. Teste o URL final /exec com as contas autorizadas e uma não autorizada. Autorize os escopos individualmente. Não é necessário conceder permissão de edição do código aos jogadores para o uso básico.
10. No GitHub, Settings → Pages: GitHub Actions. Atualize `docs/app/config.json` com o URL /exec real; aguarde a publicação de Pages. Instale pelo portal permanente.

## 3. Atualização do ambiente existente

Antes de mudar código, confira alterações locais, faça backup da planilha privada e anote a versão anterior/identificador da implantação.

```powershell
cd "$HOME\AppsScript\AvatarUpgrade"
git status
git pull origin main
Get-ChildItem tests/*.test.js | ForEach-Object {
    node $_.FullName
    if ($LASTEXITCODE -ne 0) { throw "Falha: $($_.Name)" }
}
node scripts/build-fitness-catalog.js --check
node scripts/build-study-catalog.js --check
clasp.cmd status
clasp.cmd push
```

Não execute `clasp pull` na pasta de desenvolvimento como atualização normal (pode sobrescrever a versão Git). `clasp push` envia arquivos do projeto, não publica automaticamente uma nova versão /exec. No Apps Script, Implantar → Gerenciar implantações → Editar → selecionar nova versão → Implantar; ou use nova implantação deliberadamente. Em seguida:

- Confira autenticação e funções essenciais na implantação /exec publicada.
- Se o URL mudou, altere só `appUrl` em `docs/app/config.json`, commit sem alterar a base. Exemplo:

  ```json
  {
    "appUrl": "https://script.google.com/macros/s/IDENTIFICADOR_DA_IMPLANTACAO/exec"
  }
  ```

- O valor real da release está no [arquivo de configuração](app/config.json). Não acrescente token, senha, e-mail, query de autenticação ou dados privados. A configuração do portal é buscada sem cache ao abrir/voltar à tela.
- Aguarde o workflow Pages completar, abra [o portal](https://pedromaintenance.github.io/avatar-upgrade/app/) e teste Atualizar conexão. Atualizações de destino não exigem reinstalar o PWA; a atualização de ícone em dispositivos antigos pode demorar.

## 4. Backup e recuperação

- Antes de alterações de schema, migrações ou grandes cargas, faça uma cópia privada da planilha completa no Drive com acesso restrito. Preserve IDs, cabeçalhos, conteúdo JSON e os eventos; não exporte dados pessoais para GitHub.
- O Git guarda código/catálogos, **não** o banco real, preferências do usuário, gatilhos, IDs de calendários e configurações pessoais. Registre as configurações e identifique recursos de integração separadamente e de forma segura.
- Em incidente de código, priorize restaurar a versão anterior da implantação (se compatível com o banco atual) pelo gerenciador do Apps Script, depois alinhe o Git por revert/novo commit; não use force-push. Reponte o portal se necessário.
- Em incidente de dados, pare edições/envios, faça cópia do estado atual, confira a extensão do problema e restaure de uma cópia privada validada. Se usar outra planilha, atualize SPREADSHEET_ID com autorização; calendários, gatilhos e preferências precisam de verificação separada. **Não apague eventos ou tabelas para tentar corrigir XP.**
- Não há backup agendado, restore automatizado ou migração automática de produção garantidos pela v0.9.5.

## 5. Google Agenda e notificações

- Cada jogador autoriza Calendar/Mail/ScriptApp na própria conta. Agendamentos criam um calendário secundário AvatarUpgrade; IDs são guardados por usuário. Não há leitura de eventos de outros calendários nem importação de edições externas.
- Sincronização falha pode ser retentada em Lembretes → Sincronizar pendências. Examine o status; ao reagendar, o mesmo identificador de evento é reutilizado, e ao cancelar, a missão permanece intacta.
- Para e-mails de compromissos, Lembretes → Ativar e-mails. O gatilho instalável executa como seu criador, em intervalos de aproximadamente cinco minutos. Tolerância de 15 minutos após a antecedência, respeitando fim do compromisso, conclusão/cancelamento e bloqueio da sequência. Envio incerto não é repetido automaticamente para evitar duplicidade. Há cotas e falhas de fornecedor.
- Notificações de Companhia são outro canal, habilitado por padrão, controlado pelo destinatário. A falha de e-mail não invalida a interação registrada; não promete reentrega automática.
- Remova/desative gatilhos de lembretes quando descontinuar um ambiente; não use canais para alarmes médicos ou operacionais críticos.

## 6. Solução de problemas

| Sintoma | Verificação / ação segura |
|---|---|
| Acesso não autorizado | Conta Google selecionada, allowlist e configuração de execução. Conta sem e-mail identificável é bloqueada. |
| “Você não tem permissão para acessar o documento solicitado” | Confirme SPREADSHEET_ID e permissão de editor da conta na planilha; não torne a planilha pública. |
| PowerShell bloqueia npm.ps1/clasp.ps1 | Use npm.cmd e clasp.cmd em vez de alterar política de execução do sistema indiscriminadamente. |
| Git push rejeitado | Investigue git status e sincronize históricos; resolva conflitos preservando arquivos e segredos. Não force push. |
| Página não encontrada no URL /exec | Copie o URL da implantação web ativa; confira caracteres, especialmente underscore, e conta/permissão. Atualize config após validar. |
| Portal com endereço antigo | Atualizar conexão, recarregar e conferir workflow Pages/config. O manifesto e o ícone podem ter cache separado. |
| Gráfico sem renderização | Confira internet/CDN; use a tabela de valores de fallback. |
| Banco com cabeçalhos incompatíveis | Compare os nomes com documentação e backup; não renomeie ou apague colunas sem plano de migração. |
| Lembrete não chegou | Confira canal correto, consentimento, gatilho da conta, antecedência, estado do compromisso, sincronização e cotas; não dispare duplicadamente sem revisão. |
| Missão bloqueada | Verifique horário de disponibilidade e conclusão das etapas anteriores da campanha fechada. |

## 7. Registro de release

Registre versão, data, escopo, commit do código, URL /exec (em config), validação automatizada e status de testes manuais. Não declare v1 sem os critérios do [roadmap](../ROADMAP.md). Esta release não exige recriar banco e não modifica o schema do aplicativo.
