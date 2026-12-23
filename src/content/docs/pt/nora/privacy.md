---
title: Privacidade e bloqueio
description: Bloqueio de anúncios e rastreadores, limpeza de ligações, proteção contra fugas de WebRTC e configurações de proxy no Nora.
sidebar:
  order: 3.7
---
Por predefinição, o Nora bloqueia anúncios e rastreadores, limpa as ligações e impede fugas de IP por WebRTC. A utilização de um proxy é opcional.

## Bloquear anúncios e rastreadores

A opção **Ativar a lista de bloqueio da rede**, em **Configurações → Preferências**, bloqueia os pedidos a servidores conhecidos de anúncios e rastreamento. Utiliza a EasyList, a EasyPrivacy e as listas do Brave, e está ativada por predefinição. Toque em **Atualizar Lista de bloqueio** para obter as regras mais recentes.

Se uma página não funcionar, desative **Bloquear anúncios neste site** no respetivo menu **⋮**. No computador, a opção está no menu da guia. O bloqueio continua ativo nos outros sites.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferências</h2>
    <p class="screenshot-card__body">
      As configurações da lista de bloqueio, do WebRTC e do proxy estão no fim da página.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Preferências do Nora com Ativar a lista de bloqueio da rede e Impedir fugas de IP por WebRTC ativados e Ativar proxy desativado" />
    </div>
  </figure>
</div>

## Remover o rastreamento das ligações

O Nora remove parâmetros de rastreamento como `fbclid`, `igsh` e `utm_source` quando abre, partilha ou copia uma ligação. Não precisa de ativar nada.

## Impedir fugas de WebRTC

Os sites podem utilizar o WebRTC, a tecnologia das chamadas no navegador, para descobrir o seu endereço IP real, mesmo quando utiliza um proxy ou uma VPN. A opção **Impedir fugas de IP por WebRTC** evita isto e está ativada por predefinição.

A maioria das chamadas continua a funcionar. Se alguma não se ligar, desative a opção em **Configurações → Preferências** e recarregue a página.

## Utilizar um proxy

No Android e no iOS, ative **Ativar proxy** em **Configurações → Preferências** e introduza os dados de um proxy HTTP ou SOCKS. Aplica-se aos sites que abre e ao Feed. A aplicação para computador não tem esta configuração.

- O nome de utilizador e a palavra-passe ficam no seu dispositivo. Não são incluídos nas cópias de segurança nem na sincronização.
- No Android, outras aplicações do dispositivo podem utilizar a ligação do proxy enquanto houver um nome de utilizador e uma palavra-passe definidos.
- O iOS 16 suporta apenas um proxy HTTP, e só para o Feed. Tudo o resto requer o iOS 17 ou posterior.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Introduza um servidor e uma porta. O nome de utilizador e a palavra-passe são opcionais.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Configurações de proxy do Nora com os tipos HTTP e SOCKS e campos para servidor, porta, nome de utilizador e palavra-passe" />
    </div>
  </figure>
</div>

## Limpar os dados de um site

Para terminar sessão num site e remover os respetivos dados, abra-o e escolha **⋮ → Ferramentas → Dados do site → Limpar dados do site**. Isto afeta apenas o perfil atual. Para limpar um perfil inteiro, consulte [Perfis e contas](/pt/nora/profiles/).
