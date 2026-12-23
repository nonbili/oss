---
title: Estilos e scripts personalizados
description: Oculte partes das redes sociais e adicione o seu próprio CSS e JavaScript no Nora.
sidebar:
  order: 8
---
O Nora tem interruptores para ocultar as distrações mais comuns. Também pode adicionar o seu próprio CSS e JavaScript a qualquer site.

## Utilizar as opções integradas

Abra **Configurações → Serviços**. As opções de cada site aparecem por baixo do respetivo nome:

- **Facebook:** Oculte o feed.
- **Reddit:** Oculte as publicações de jogos ou abra a versão antiga do Reddit no Android e no iOS.
- **X:** Oculte os separadores da linha do tempo inicial, o Grok, as recomendações ou as contagens de interações. Também pode começar em **A seguir** e ver primeiro os resultados de pesquisa mais recentes.

Quando instala o Nora, só a opção **Ocultar a barra de navegação inferior do X ao deslocar** está ativada. Aqui também pode desativar um site para o remover da página de nova guia.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Serviços</h2>
    <p class="screenshot-card__body">
      Opções para cada site. O X é o que tem mais.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Configurações de Serviços do Nora com os interruptores do X, incluindo Ocultar a interface do Grok no X e Ocultar contagens de interações do X" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Estilos e scripts do utilizador</h2>
    <p class="screenshot-card__body">
      Ative ou desative os seus próprios estilos e scripts.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Página Estilos e scripts do utilizador do Nora com exemplos de estilos e scripts personalizados, cada um com um interruptor" />
    </div>
  </figure>
</div>

## Adicionar um estilo

1. Abra **Configurações → Estilos e scripts do utilizador** e toque em **Adicionar estilo**.
2. Introduza um nome e indique os sites a que se destina em **Padrões de host**.
3. Escreva o seu CSS ou escolha **Importar CSS** para carregar um ficheiro.
4. Toque em **Pré-visualizar** para o experimentar na guia atual e, depois, guarde.

Por exemplo, isto oculta as imagens das publicações no X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Editar estilo personalizado</h2>
    <p class="screenshot-card__body">
      Escolha os sites, ignore algumas páginas e pré-visualize o resultado.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Editor de estilos personalizados do Nora com campos para o nome, os padrões de host, os caminhos excluídos e o CSS" />
    </div>
  </figure>
</div>

## Escolher onde se aplica

Separe várias entradas com vírgulas.

| **Padrões de host** | Corresponde a |
| --- | --- |
| `reddit.com` | `reddit.com`. Os estilos também se aplicam a `www.reddit.com`, mas os scripts não. |
| `*.reddit.com` | Todos os subdomínios, como `www.reddit.com` e `old.reddit.com` |

Para ignorar algumas páginas desses sites, utilize **Excluir caminhos**. O Nora compara cada entrada com o caminho e a consulta completos do endereço, e `*` corresponde a qualquer coisa:

| **Excluir caminhos** | Ignora |
| --- | --- |
| `/groups/*` | Todas as páginas em `/groups/` |
| `*search_results*` | Qualquer página com `search_results` no caminho ou na consulta |

## Adicionar um script

Toque em **Adicionar script** na mesma página. O script é executado uma vez sempre que uma página correspondente é carregada. Toque em **Executar** para o experimentar na guia atual.

**Fixar na barra de ferramentas** adiciona um botão para o script à barra de ferramentas nos sites correspondentes, para que o possa executar quando precisar.

Também pode importar um ficheiro de userscript. O Nora lê o nome, os sites de `@match` e `@include` e as exclusões. De `@match`, utiliza apenas a parte do site, não o caminho. Não disponibiliza as funções `GM_` de que alguns userscripts precisam, pelo que esses scripts podem não funcionar.

Se um script continuar em execução enquanto navega num site, pode chamar `noraUserScript.isExcluded()` para verificar se deve parar na página atual.

Um script pode ler e alterar tudo nos sites a que se aplica, incluindo a sua conta. Adicione apenas scripts em que confia.

## Quando algo deixa de funcionar

Os sites mudam com frequência e, quando isso acontece, um estilo ou script pode deixar de funcionar. Desative os seus estilos e scripts um a um para encontrar a causa. As regras curtas para um só site são as mais fáceis de corrigir.
