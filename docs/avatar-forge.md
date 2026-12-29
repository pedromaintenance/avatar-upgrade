# Avatar Forge — AvatarUpgrade v1.1.0

29/12/2026. Estúdio de aparência do personagem, integrado à ficha e à Companhia. As atividades, os níveis, missões e habilidades não mudam.

## Usar

1. Em Ficha, abra **Personalizar personagem** (Personalizar no mobile).
2. Escolha um dos sete estilos visuais. O low-poly clássico continua sendo corpo inteiro, com os controles originais, 15 parâmetros e 133 opções.
3. Nos demais estilos, escolha uma categoria, clique em uma miniatura para aplicar uma peça ou selecione uma cor. A lista é paginada; componentes opcionais permitem **Nenhum**. **Automático** deixa o componente a cargo da semente determinística do estilo. Algumas partes só são visíveis quando a peça correspondente está presente.
4. **Aleatório** gera uma nova aparência do estilo ativo; **Padrão** restaura somente aquele estilo. Trocar de estilo mantém as outras aparências no rascunho.
5. Clique **Salvar** para persistir o estilo ativo e os estilos editados. Cancelar descarta o rascunho. A ficha e Companhia exibem a aparência ativa.
6. **Exportar SVG** gera a imagem do estilo ativo. **Exportar JSON** gera apenas o pacote de aparência, sem e-mail, XP, nome, medições ou outros dados privados. A exportação não é uma sincronização com outro jogo; a importação por arquivo e a integração com o Mestre da Carcaça ficam para uma entrega posterior.

Em telas pequenas, deslize horizontalmente a galeria e as categorias; as miniaturas mantêm três colunas e a prévia fica no painel superior quando possível.

## Arte e licenças

| Estilo | Criador | Licença artística |
|---|---|---|
| Low-poly clássico | AvatarUpgrade | Arte original do projeto |
| [Adventurer](https://www.dicebear.com/styles/adventurer/) | Lisa Wischofsky | CC BY 4.0 |
| [Lorelei](https://www.dicebear.com/styles/lorelei/) | Lisa Wischofsky | CC0 1.0 |
| [Avataaars](https://avataaars.com/) | Pablo Stanley | Gratuito para uso pessoal e comercial (conforme pacote) |
| [Open Peeps](https://www.openpeeps.com/) | Pablo Stanley | CC0 1.0 |
| [Pixel Art](https://www.dicebear.com/styles/pixel-art/) | DiceBear | CC0 1.0 |
| [Bottts](https://bottts.com/) | Pablo Stanley | Gratuito para uso pessoal e comercial (conforme pacote) |

O motor e as definições de estilo utilizados foram fixados na versão npm 9.4.3 de DiceBear. Os avisos de código MIT e licenças de arte fornecidos nos pacotes estão incluídos nos bundles e copiados em [avatar-licenses](avatar-licenses/). Os SVG gerados mantêm seus metadados de autoria, e o estúdio mostra o crédito do estilo ativo. Essas famílias vêm de bibliotecas de diferentes artistas adaptadas ao motor DiceBear; não são seis motores gráficos independentes. Os estilos externos são retratos, não sprites animados ou personagens completos de jogo.

## Compatibilidade e persistência

O campo já existente `Personagens.avatar` aceita `lp1:` (formato clássico) e `af2:` (JSON de aparência). Exemplos:

```json
{
  "active": "adventurer",
  "looks": {
    "lowpoly": "lp1:102110000000000",
    "adventurer": {"seed": "AU-adventurer", "parts": {"hair": "short16", "hairColor": "38242c"}}
  }
}
```

O valor na planilha recebe prefixo `af2:` seguido do JSON compacto. Ao abrir um avatar clássico, o editor mantém o código low-poly; ao salvar o estúdio, adiciona o novo formato sem alterar o visual. Os estilos só entram na configuração conforme utilizados. A validação de servidor rejeita estilos, nomes de peças, cores, sementes e formatos não reconhecidos. O servidor não interpreta SVG fornecido pelo jogador. Não há migração ou nova aba na planilha.

Versões antigas (1.0 e anteriores) não compreendem `af2:`; evite editar perfis numa implantação antiga após usar o estúdio. Para restaurar em emergência, faça backup e extraia o valor original de `looks.lowpoly`. A sincronização com o Mestre da Carcaça não está implementada.

## Construção

As seis bibliotecas estão vendorizadas em `apps-script/AvatarForgeArt1.html` a `AvatarForgeArt6.html`, e são incluídas no template Index por HtmlService. Não há dependência de API externa, nem transmissão de nome ou identificador ao fornecedor. O aplicativo inteiro continua necessitando da conexão com Google Apps Script para carregar e gravar dados. Os seis bundles totalizam cerca de 1 MB sem compressão.

Para reconstruir os bundles, execute na raiz:

```powershell
cd tools/avatar-forge
npm ci
npm run build
cd ../..
node tests/avatar-forge.test.js
```

O gerador fixa versões via lock, atualiza o manifesto de opções em Code.gs/Index.html e o [catálogo JSON público](avatar-forge-catalog.json). As dependências npm não são necessárias para usar ou implantar os arquivos compilados.

## Qualidade e implantação

A suíte Node.js verifica os seis renderizadores locais e o clássico, 918 renderizações/variações (incluindo opções de ocultar peças), determinismo, paridade do catálogo, validação de entrada, exportabilidade do SVG e compatibilidade com o formato antigo. Os 16 testes Node.js e os dois verificadores de catálogo passaram. Uma prévia local com Chromium foi exercitada em 1440×900 e 390×844, com alternância entre estilos, edição, preservação das escolhas e ausência de overflow horizontal do modal. Ainda falta validar o HtmlService e o salvamento real com duas contas após a implantação.

Atualize normalmente com `git pull origin main`, `clasp.cmd status` e `clasp.cmd push`, incluindo os seis novos HTMLs. Publique uma nova implantação/versão e atualize o URL do portal se necessário. Não execute initDatabase novamente.
