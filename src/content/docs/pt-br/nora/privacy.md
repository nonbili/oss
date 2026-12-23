---
title: Privacidade e bloqueio
description: Bloqueio de anúncios e rastreadores, limpeza de links, proteção contra vazamentos do WebRTC e configurações de proxy no Nora.
sidebar:
  order: 3.7
---
Por padrão, o Nora bloqueia anúncios e rastreadores, limpa links e evita vazamentos de IP do WebRTC. O uso de um proxy é opcional.

## Bloqueie anúncios e rastreadores

A opção **Ativar a lista de bloqueio da rede**, em **Configurações → Preferências**, bloqueia solicitações a servidores conhecidos de anúncios e rastreamento. Ela usa a EasyList, a EasyPrivacy e as listas do Brave, e vem ativada por padrão. Toque em **Atualizar Lista de bloqueio** para obter as regras mais recentes.

Se uma página não funcionar, desative **Bloquear propagandas neste site** no menu **⋮** dela. No desktop, a opção fica no menu da aba. O bloqueio continua ativo nos outros sites.

![Preferências do Nora com Ativar a lista de bloqueio da rede e Evita vazamentos de IP do WebRTC ativados e Ativar proxy desativado](/screenshots/nora/privacy/blocklist.webp "As configurações da lista de bloqueio, do WebRTC e do proxy ficam no fim da página.")

## Remova o rastreamento dos links

O Nora remove parâmetros de rastreamento como `fbclid`, `igsh` e `utm_source` quando você abre, compartilha ou copia um link. Você não precisa ativar nada.

## Evite vazamentos do WebRTC

Os sites podem usar o WebRTC, a tecnologia por trás das chamadas no navegador, para descobrir seu endereço IP real, mesmo quando você usa um proxy ou uma VPN. A opção **Evita vazamentos de IP do WebRTC** impede isso e vem ativada por padrão.

A maioria das chamadas continua funcionando. Se alguma não conectar, desative a opção em **Configurações → Preferências** e recarregue a página.

## Use um proxy

No Android e no iOS, ative **Ativar proxy** em **Configurações → Preferências** e informe os dados de um proxy HTTP ou SOCKS. Ele se aplica aos sites que você abre e ao Feed. O app para desktop não tem essa configuração.

- O nome de usuário e a senha ficam no seu dispositivo. Eles não são incluídos nos backups nem na sincronização.
- No Android, outros apps do seu dispositivo podem usar a conexão do proxy enquanto houver um nome de usuário e uma senha definidos.
- O iOS 16 só aceita proxy HTTP, e apenas para o Feed. Todo o resto exige o iOS 17 ou posterior.

![Configurações de proxy do Nora com os tipos HTTP e SOCKS e campos para servidor, porta, nome de usuário e senha](/screenshots/nora/privacy/proxy.webp "Informe um servidor e uma porta. O nome de usuário e a senha são opcionais.")

## Limpe os dados de um site

Para sair da sua conta em um site e remover os dados dele, abra-o e escolha **⋮ → Ferramentas → Dados do site → Excluir dados do site**. Isso afeta apenas o perfil atual. Para limpar um perfil inteiro, consulte [Perfis e contas](/pt-br/nora/profiles/).
