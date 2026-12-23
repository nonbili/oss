---
title: Perfis e contas
description: Use várias contas no mesmo site com os perfis do Nora, separe as sessões por site e navegue sem fazer login.
sidebar:
  order: 3.6
---
Cada perfil tem seus próprios cookies e dados de sites. Faça login com uma conta em um perfil e com outra em um segundo perfil, e as duas continuam conectadas. Você também pode manter um perfil sem login.

## Adicione um perfil

Abra **Configurações → Perfis e Sessões** e toque em **+**. Dê ao perfil um nome e uma cor para diferenciar as abas dele.

O menu **⋮** ao lado de cada perfil tem estas ações:

- **Editar:** Mude o nome ou a cor.
- **Exportar os cookies do perfil:** Salve os cookies do perfil em um arquivo. O arquivo pode conter sessões de login, então não o compartilhe.
- **Excluir dados:** Saia de todas as contas neste perfil e feche as abas dele.
- **Deletar:** Remova o perfil, os dados e as abas dele. O perfil Default não pode ser excluído.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Perfis e Sessões</h2>
    <p class="screenshot-card__body">
      Seus perfis, com as configurações de sessão abaixo.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Configurações de Perfis e Sessões do Nora com quatro perfis, Um perfil por site e Ocultar pedidos de login" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Escolha um perfil</h2>
    <p class="screenshot-card__body">
      Escolha um perfil no topo de uma nova aba e depois abra um site.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Página de nova aba do Nora com os perfis Automático, Default, Work e Personal acima da lista de sites" />
    </div>
  </figure>
</div>

## Escolha um perfil para uma aba

- **Nova aba:** Escolha um perfil no topo da página antes de abrir um site.
- **Aba que já está aberta:** Escolha **Reabrir no perfil** no menu **⋮**. No desktop, a opção fica no menu da aba.
- **Link em uma página:** Mantenha o link pressionado e escolha **Abrir no perfil**.

Os links que você abre em uma aba continuam no perfil dessa aba.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Reabrir no perfil</h2>
    <p class="screenshot-card__body">
      Mude a página atual para outra conta.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Janela Reabrir aba no perfil do Nora, com Default selecionado para uma página do Bluesky" />
    </div>
  </figure>
</div>

## Separe todos os sites automaticamente

Ative **Um perfil por site** em **Configurações → Perfis e Sessões** para dar a cada site sua própria sessão sem precisar criar perfis. A opção vem desativada por padrão.

As novas abas passam a usar **Automático**. Um link aberto em um site continua na sessão desse site, mesmo que leve a outro. Você ainda pode escolher um dos seus próprios perfis para qualquer aba.

Toque em **Gerenciar perfis automáticos** para ver essas sessões e excluir as que não são mais necessárias. Ao excluir uma, você sai da sua conta nesse site.

## Navegue sem fazer login

Ative **Ocultar pedidos de login** em **Configurações → Perfis e Sessões**. O Nora adiciona um perfil anônimo que oculta os avisos para fazer login ou abrir no aplicativo no Facebook, Instagram, Threads, Tumblr e X. Seus outros perfis não mudam.

Nesse perfil, o Instagram abre na versão para desktop, então você pode continuar rolando os posts de uma conta pública e reproduzi-los. Se um site não funcionar bem assim, desative **Ocultar pedidos de login neste site** no menu **⋮** dele.

Para encontrar posts públicos, abra **⋮ → Ferramentas → Pesquisar** e use **Pesquisar posts públicos**. A pesquisa é feita em uma rede por vez pelo DuckDuckGo.

Esse modo oculta avisos. Ele não oculta seu endereço IP nem libera contas privadas.

## Faça login com um cookie

Alguns sites não permitem fazer login dentro de um app. Se isso acontecer, copie sua sessão de um navegador no computador:

1. Em um computador, faça login no site. Depois, copie o cabeçalho `Cookie` da solicitação da página nas ferramentas para desenvolvedores do navegador ou exporte um arquivo `cookies.txt` com uma extensão de navegador.
2. No Nora, abra o mesmo site em uma aba.
3. Abra **⋮ → Ferramentas → Dados do site** e toque em **Injetar cookie**.
4. Escolha um perfil e cole o cabeçalho ou importe o arquivo.

Qualquer pessoa com esses cookies pode usar sua conta. Não os compartilhe e exclua as cópias quando terminar.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Dados do site</h2>
    <p class="screenshot-card__body">
      Exporte, injete ou limpe os cookies do site que está aberto.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Ferramentas de Dados do site do Nora com botões para Exportar cookies.txt, Injetar cookie e Excluir dados do site" />
    </div>
  </figure>
</div>
