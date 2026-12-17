---
title: 'O Nora 0.9.9 traz as abas ao alcance do polegar no Android'
description: 'Alterne entre abas na parte inferior da tela, ignore páginas específicas em estilos e scripts personalizados e pesquise no Xueqiu em uma nova aba.'
date: 2026-12-17
product: nora
---

Toque no contador de abas em um celular Android para que suas abas deslizem de baixo para cima na tela. O Nora abre a lista na sua aba atual, mantendo **+** e **Fechar todos** sempre visíveis enquanto você rola. Toque em uma aba para alternar ou deslize para baixo a partir do topo da lista para fechá-la.

![Alternador de abas do Nora no Android exibindo Wikipedia, GitHub e a aba selecionada Nonbili OSS em um painel na parte inferior da tela](/blog/nora-0-9-9/tab-switcher.webp "A aba atual fica destacada na lista.")

Quer deixar os atalhos da nova aba ao alcance também? Ative o **Modo para uma mão** em **Configurações → Aparência → Barra de ferramentas**. Essa configuração antes ficava no alternador de abas. Agora ela move os atalhos para a parte inferior sem limitar a altura da lista de abas.

## Ignore páginas específicas em estilos e scripts personalizados

Um estilo personalizado que facilita a leitura de artigos também pode acabar espremendo páginas de grupos e resultados de pesquisa em uma coluna estreita. Agora você pode deixar essas páginas de fora.

Abra o estilo em **Configurações → Estilos e scripts do usuário** e informe `/groups/*, *search_results*` em **Excluir caminhos**. O Nora verifica cada padrão separado por vírgula comparando-o com o caminho e a string de consulta da página. O `*` corresponde a qualquer texto.

- `/groups/*` ignora todas as páginas dentro de `/groups/`, como `/groups/42/`.
- `*search_results*` ignora qualquer página com `search_results` em qualquer parte do caminho ou da consulta, como `/browse?view=search_results`.

![Editor de estilo personalizado do Nora com example.com em Padrões de host e /groups/\*, \*search_results\* em Excluir caminhos](/blog/nora-0-9-9/exclude-paths.webp "Separe múltiplas exceções com uma vírgula.")

O Nora remove o estilo quando você acessa uma página excluída e o reaplica quando você sai dela, mesmo que o site troque de página sem recarregar.

Os scripts personalizados têm o mesmo campo **Excluir caminhos**. O Nora não inicia um script em uma página excluída. Se o seu script continuar em execução enquanto você navega entre páginas, ele pode chamar `noraUserScript.isExcluded()` para decidir quando pausar.

Para estilos, informar `example.com` em **Padrões de host** agora também cobre `www.example.com`. Além disso, **Pré-visualizar** avisa se o estilo não vai permanecer ativo por estar desativado, porque o host não corresponde ou porque a página está excluída.

## Adicione o Xueqiu à nova aba

Você pode ativar o atalho e a pesquisa separadamente. Ambos vêm desativados por padrão.

- Em **Configurações → Serviços**, ative o **Xueqiu** para adicioná-lo aos atalhos da nova aba.
- Em **Configurações → Procurar**, ative o **Xueqiu** para pesquisar no site diretamente de uma nova aba.

## O que mais mudou

- **X** — Se o bloqueio de anúncios estiver ativado, o Nora agora filtra anúncios tanto na nova quanto na versão anterior do cliente web do X.
- **Android** — Em páginas com muitas imagens, um toque longo podia salvar a imagem errada. Agora o Nora salva a imagem que você tocou.
- **iPadOS** — A barra de ferramentas agora fica alinhada aos controles da janela sem sobrepô-los.
- **Idiomas** — Japonês, holandês, tailandês e persa levam o Nora a 26 idiomas. Esta versão também corrige traduções existentes e preenche as que faltavam. Escolha um idioma em **Configurações → Aparência → Idioma** ou [ajude a traduzir o Nora no Weblate](https://hosted.weblate.org/projects/nora).

[Veja as mudanças no GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Baixe o Nora

[Instale ou atualize o Nora](/pt-br/nora/install/) ou explore a [documentação do Nora](/pt-br/nora/) para saber mais.
