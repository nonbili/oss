---
title: Estilos e scripts personalizados
description: Oculte partes das redes sociais e adicione seu próprio CSS e JavaScript no Nora.
sidebar:
  order: 8
---
O Nora tem opções para ocultar as distrações mais comuns. Você também pode adicionar seu próprio CSS e JavaScript a qualquer site.

## Use as opções integradas

Abra **Configurações → Serviços**. As opções de cada site aparecem abaixo do nome dele:

- **Facebook:** Oculte o feed.
- **Reddit:** Oculte os posts de jogos ou abra a versão antiga do Reddit no Android e no iOS.
- **X:** Oculte as abas da linha do tempo inicial, o Grok, as recomendações ou as contagens de engajamento. Você também pode começar em **Seguindo** e ver primeiro os resultados de pesquisa mais recentes.

Quando você instala o Nora, só a opção **Ocultar a barra de navegação inferior do X ao rolar** vem ativada. Aqui você também pode desativar um site para removê-lo da página de nova aba.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Serviços</h2>
    <p class="screenshot-card__body">
      Opções para cada site. O X é o que tem mais.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Configurações de Serviços do Nora com as opções do X, incluindo Ocultar a interface do Grok no X e Ocultar contagens de engajamento do X" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Estilos e scripts do usuário</h2>
    <p class="screenshot-card__body">
      Ative ou desative seus próprios estilos e scripts.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Página Estilos e scripts do usuário do Nora com exemplos de estilos e scripts personalizados, cada um com seu botão de ativação" />
    </div>
  </figure>
</div>

## Adicione um estilo

1. Abra **Configurações → Estilos e scripts do usuário** e toque em **Adicionar estilo**.
2. Digite um nome e informe os sites em que ele será usado em **Padrões de host**.
3. Escreva seu CSS ou escolha **Importar CSS** para carregar um arquivo.
4. Toque em **Pré-visualizar** para testar na aba atual e depois salve.

Por exemplo, este código oculta as imagens dos posts no X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Editar estilo personalizado</h2>
    <p class="screenshot-card__body">
      Escolha os sites, ignore algumas páginas e veja uma prévia do resultado.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Editor de estilos personalizados do Nora com campos para nome, padrões de host, caminhos excluídos e CSS" />
    </div>
  </figure>
</div>

## Escolha onde ele se aplica

Separe as entradas com vírgulas.

| **Padrões de host** | Corresponde a |
| --- | --- |
| `reddit.com` | `reddit.com`. Os estilos também se aplicam a `www.reddit.com`, mas os scripts não. |
| `*.reddit.com` | Todos os subdomínios, como `www.reddit.com` e `old.reddit.com` |

Para ignorar algumas páginas desses sites, use **Excluir caminhos**. O Nora compara cada entrada com o caminho e a consulta completos do endereço, e `*` corresponde a qualquer coisa:

| **Excluir caminhos** | Ignora |
| --- | --- |
| `/groups/*` | Todas as páginas em `/groups/` |
| `*search_results*` | Qualquer página com `search_results` no caminho ou na consulta |

## Adicione um script

Toque em **Adicionar script** na mesma página. O script é executado uma vez sempre que uma página correspondente é carregada. Toque em **Executar** para testar na aba atual.

**Fixar na barra de ferramentas** adiciona um botão para o script na barra de ferramentas dos sites correspondentes, para você executá-lo quando precisar.

Você também pode importar um arquivo de userscript. O Nora lê o nome, os sites de `@match` e `@include` e as exclusões. De `@match`, ele usa só a parte do site, não o caminho. Ele não oferece as funções `GM_` de que alguns userscripts precisam, então esses scripts podem não funcionar.

Se um script continuar em execução enquanto você navega por um site, ele pode chamar `noraUserScript.isExcluded()` para verificar se deve pausar na página atual.

Um script pode ler e alterar tudo nos sites em que se aplica, incluindo sua conta. Adicione apenas scripts em que você confia.

## Quando algo para de funcionar

Os sites mudam com frequência, e um estilo ou script pode parar de funcionar quando isso acontece. Desative seus estilos e scripts um por um para encontrar a causa. Regras curtas para um único site são as mais fáceis de corrigir.
