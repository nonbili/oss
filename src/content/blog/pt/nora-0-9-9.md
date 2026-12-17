---
title: 'O Nora 0.9.9 coloca os separadores ao alcance do polegar no Android'
description: 'Mude de separador na parte inferior do ecrã, ignore páginas específicas em estilos e scripts personalizados e pesquise no Xueqiu a partir de um novo separador.'
date: 2026-12-17
product: nora
---

Toque no contador de separadores num telemóvel Android e os seus separadores deslizam para cima a partir da parte inferior do ecrã. O Nora abre a lista no separador atual, mantendo **+** e **Fechar todos** sempre visíveis enquanto percorre a lista. Toque num separador para mudar ou deslize para baixo a partir do topo da lista para a fechar.

![Seletor de separadores do Nora no Android a mostrar a Wikipedia, o GitHub e o separador selecionado Nonbili OSS num painel na parte inferior do ecrã](/blog/nora-0-9-9/tab-switcher.webp "O separador atual está destacado na lista.")

Quer ter os atalhos de novo separador também ao alcance da mão? Ative o **Modo de uma mão** em **Configurações → Aparência → Barra de ferramentas**. Esta opção encontrava-se anteriormente no seletor de separadores. Agora aproxima os atalhos da parte inferior sem limitar a altura da lista de separadores.

## Ignore páginas específicas em estilos e scripts personalizados

Um estilo personalizado que facilita a leitura de artigos pode também comprimir páginas de grupos e resultados de pesquisa numa coluna estreita. Agora pode deixar essas páginas inalteradas.

Abra o estilo em **Configurações → Estilos e scripts do utilizador** e introduza `/groups/*, *search_results*` em **Excluir caminhos**. O Nora compara cada padrão separado por vírgulas com o caminho e os parâmetros de consulta da página. O `*` corresponde a qualquer texto.

- `/groups/*` ignora todas as páginas em `/groups/`, como `/groups/42/`.
- `*search_results*` ignora qualquer página com `search_results` em qualquer parte do caminho ou da consulta, como `/browse?view=search_results`.

![Editor de estilos personalizados do Nora com example.com em Padrões de host e /groups/\*, \*search_results\* em Excluir caminhos](/blog/nora-0-9-9/exclude-paths.webp "Separe várias exceções com uma vírgula.")

O Nora remove o estilo quando visita uma página excluída e volta a aplicá-lo quando sai dela, mesmo que o site mude de página sem recarregar.

Os scripts personalizados têm o mesmo campo **Excluir caminhos**. O Nora não inicia um script numa página excluída. Se o seu script continuar em execução enquanto navega entre páginas, pode chamar `noraUserScript.isExcluded()` para decidir quando pausar.

Nos estilos, introduzir `example.com` em **Padrões de host** agora também abrange `www.example.com`. A opção **Pré-visualizar** também o avisa se o estilo não ficar ativo por estar desativado, por o host não corresponder ou por a página estar excluída.

## Adicione o Xueqiu ao novo separador

Pode ativar o atalho e a pesquisa separadamente. Ambos vêm desativados por predefinição.

- Em **Configurações → Serviços**, ative o **Xueqiu** para o adicionar aos atalhos de novo separador.
- Em **Configurações → Procurar**, ative o **Xueqiu** para pesquisar no site diretamente a partir de um novo separador.

## Outras alterações

- **X** — Com o bloqueio de anúncios ativo, o Nora agora filtra anúncios tanto na nova versão como na versão anterior do cliente web do X.
- **Android** — Em páginas com muitas imagens, um toque longo podia guardar a imagem errada. O Nora agora guarda a imagem em que tocou.
- **iPadOS** — A barra de ferramentas agora alinha-se com os controlos da janela sem se sobrepor a eles.
- **Idiomas** — O japonês, o neerlandês, o tailandês e o persa elevam o Nora para 26 idiomas. Esta versão também corrige traduções existentes e completa as que estavam em falta. Escolha um idioma em **Configurações → Aparência → Idioma** ou [ajude a traduzir o Nora no Weblate](https://hosted.weblate.org/projects/nora).

[Veja as alterações no GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Obtenha o Nora

[Instale ou atualize o Nora](/pt/nora/install/) ou explore a [documentação do Nora](/pt/nora/).
