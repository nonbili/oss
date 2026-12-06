---
title: "NouTube 0.7.12 permite reordenar os controles de reprodução no Android"
description: "Coloque os controles de reprodução onde quiser no Android, mantenha a capa nos downloads em Opus e escolha entre 26 idiomas do app."
date: 2026-12-06
product: noutube
---

No NouTube 0.7.12, você pode colocar **Velocidade de reprodução** e **Qualidade do vídeo** no início da barra de ferramentas do Android para que fiquem ao alcance enquanto você assiste. A atualização também adiciona capas aos downloads em Opus no Android e leva o NouTube a 26 idiomas.

## Coloque os controles de reprodução ao seu alcance

No Android, abra **Configurações → Aparência → Botões da barra de ferramentas**. Arraste **Velocidade de reprodução** e **Qualidade do vídeo** para o topo da lista para que apareçam primeiro na barra de ferramentas enquanto você assiste a um vídeo. **Timer de suspensão**, **Fila** e **Scripts fixados** também podem ser reordenados na mesma lista.

Deslize lateralmente na barra de ferramentas para acessar mais botões. Uma borda esmaecida indica quando há mais itens para rolar. Por padrão, os controles de reprodução ficam no final para que os botões de navegação permaneçam no mesmo lugar conforme os controles de reprodução aparecem e desaparecem.

![Configurações de Aparência no Android com Velocidade de reprodução e Qualidade do vídeo ativadas nas duas primeiras linhas em Botões da barra de ferramentas, com alças de arrasto à direita](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Arraste Velocidade de reprodução e Qualidade do vídeo para o topo de Botões da barra de ferramentas.")
![Página de visualização do NouTube reproduzindo Big Buck Bunny na vertical, com velocidade 1x e qualidade Automática primeiro na barra de ferramentas e um esmaecimento final sobre os botões roláveis](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Velocidade e qualidade aparecem primeiro na barra de ferramentas da página de visualização, com uma borda esmaecida mostrando mais botões ao rolar.")

## Mantenha a capa nos downloads em Opus

Quando você baixa áudio em formato Opus no Android, o NouTube incorpora os metadados da faixa e a miniatura do vídeo ao arquivo `.opus`. Um player de áudio compatível consegue exibir o título e a capa quando você abre o arquivo.

![Player de áudio VLC exibindo o arquivo Opus de Big Buck Bunny baixado localmente com a miniatura incorporada, o título da faixa e a tag de artista Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Abrir o arquivo .opus baixado no VLC mostra a capa incorporada e os metadados da faixa.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtre postagens da comunidade por canal

Se você já bloqueia um canal, o NouTube agora oculta também as postagens da comunidade e enquetes dele no seu feed do YouTube, além dos vídeos. As entradas de canais existentes são aplicadas automaticamente. Para adicionar outro canal, abra **Configurações → Lista de bloqueados → Canais** e digite o nome, identificador ou URL do canal.

## Escolha entre 26 idiomas

O NouTube agora oferece suporte a árabe, holandês, estoniano, grego, húngaro, coreano, letão, sueco e tailandês. Escolha o idioma do aplicativo em **Configurações → Aparência → Idioma**. Esta atualização também completa traduções ausentes nos idiomas existentes.

Você pode ajudar a melhorar as traduções no [Weblate](https://hosted.weblate.org/projects/noutube).

## Outras correções

- **Ocultar o botão “Perguntar ao Gemini”** agora mantém visíveis os botões Gostei e Não gostei do YouTube.
- No Android, o player do YouTube lida diretamente com o gesto de deslizar para tela cheia, reduzindo conflitos de gestos.
- O texto voltou a ficar visível ao digitar nas caixas de diálogo de cookies e do timer de suspensão.
- **Salvar em Fotos** não trava mais no iOS, e a barra de ferramentas do NouTube fica livre dos controles de janela no iPad.

[Instale ou atualize o NouTube](/pt-br/noutube/install/) ou [veja a v0.7.12 no GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
