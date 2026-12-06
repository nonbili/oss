---
title: "NouTube 0.7.12 permite reordenar os controlos de reprodução no Android"
description: "Coloque os controlos de reprodução onde quiser no Android, mantenha a capa nas transferências em Opus e escolha entre 26 idiomas da aplicação."
date: 2026-12-06
product: noutube
---

No NouTube 0.7.12, pode colocar **Velocidade de reprodução** e **Qualidade do vídeo** no início da barra de ferramentas do Android para ficarem à mão enquanto vê um vídeo. A atualização também adiciona capas às transferências em Opus no Android e leva o NouTube para 26 idiomas.

## Coloque os controlos de reprodução ao seu alcance

No Android, abra **Configurações → Aparência → Botões da barra de ferramentas**. Arraste **Velocidade de reprodução** e **Qualidade do vídeo** para o topo da lista para que apareçam primeiro na barra de ferramentas enquanto vê um vídeo. **Temporizador de suspensão**, **Fila de reprodução** e **Scripts afixados** também podem ser reordenados a partir da mesma lista.

Deslize lateralmente na barra de ferramentas para aceder a mais botões. Uma margem esbatida mostra quando existem mais botões para deslocar. Por predefinição, os controlos de reprodução ficam no fim para que os botões de navegação permaneçam no mesmo sítio à medida que os controlos de reprodução aparecem e desaparecem.

![Definições de Aparência no Android com Velocidade de reprodução e Qualidade do vídeo ativadas nas duas primeiras linhas em Botões da barra de ferramentas, com alças de arrasto à direita](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Arraste Velocidade de reprodução e Qualidade do vídeo para o topo de Botões da barra de ferramentas.")
![Página de visualização do NouTube a reproduzir Big Buck Bunny na vertical, com velocidade 1x e qualidade Automática primeiro na barra de ferramentas e um esbatimento final sobre os botões deslocáveis](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "A velocidade e a qualidade aparecem primeiro na barra de ferramentas da página de visualização, com uma margem esbatida que indica mais botões para deslocar.")

## Mantenha a capa nas transferências em Opus

Quando transfere áudio em formato Opus no Android, o NouTube incorpora os metadados da faixa e a miniatura do vídeo no ficheiro `.opus`. Um leitor de áudio compatível consegue mostrar o título e a capa quando abre o ficheiro.

![Leitor de áudio VLC a mostrar o ficheiro Opus de Big Buck Bunny transferido localmente com a miniatura incorporada, o título da faixa e a etiqueta de artista Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Abrir o ficheiro .opus transferido no VLC mostra a capa incorporada e os metadados da faixa.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtre publicações da comunidade por canal

Se já bloqueia um canal, o NouTube passa agora a ocultar também as respetivas publicações da comunidade e sondagens do seu feed do YouTube, além dos seus vídeos. As entradas de canais existentes aplicam-se automaticamente. Para adicionar outro canal, abra **Configurações → Lista de bloqueio → Canais** e introduza o nome, identificador ou URL do canal.

## Escolha entre 26 idiomas

O NouTube passa a suportar árabe, neerlandês, estónio, grego, húngaro, coreano, letão, sueco e tailandês. Escolha o idioma da aplicação em **Configurações → Aparência → Idioma**. Esta atualização também completa traduções em falta nos idiomas existentes.

Pode ajudar a melhorar as traduções no [Weblate](https://hosted.weblate.org/projects/noutube).

## Outras correções

- **Ocultar botão Perguntar ao Gemini** deixa agora visíveis os botões Gosto e Não gosto do YouTube.
- No Android, o leitor do YouTube trata diretamente o deslize para ecrã inteiro, reduzindo conflitos de gestos.
- O texto volta a ser visível quando escreve nas caixas de diálogo de cookies e do temporizador de suspensão.
- **Guardar em Fotografias** deixou de falhar no iOS, e a barra de ferramentas do NouTube mantém-se afastada dos controlos de janela no iPad.

[Instale ou atualize o NouTube](/pt/noutube/install/) ou [veja a v0.7.12 no GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
