---
title: Estilos e scripts personalizados
description: Adicione o seu próprio CSS e JavaScript ao YouTube e ao YouTube Music no NouTube.
sidebar:
  order: 8
---
O NouTube tem interruptores para ocultar os Shorts, os comentários e outras partes do YouTube. Consulte [Reprodução e visualização sem distrações](/pt/noutube/playback/) para os conhecer. Para tudo o resto, pode adicionar o seu próprio CSS e JavaScript em **Configurações → Estilos e scripts do utilizador**.

## Adicionar um estilo

1. Toque em **Adicionar CSS** e introduza um nome.
2. Escreva o seu CSS ou toque no botão da pasta para carregar um ficheiro.
3. Toque em **Gravar**.

Por exemplo, isto mostra as miniaturas dos vídeos em cinzento:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Os estilos aplicam-se ao YouTube e ao YouTube Music. O YouTube utiliza páginas diferentes nos telemóveis e nos computadores, pelo que um estilo escrito para uns pode não funcionar nos outros.

## Adicionar um script

1. Toque em **Adicionar script** e introduza um nome.
2. Escreva o seu JavaScript ou toque no botão da pasta para carregar um ficheiro.
3. Toque em **Executar** para o experimentar na página atual e, depois, em **Gravar**.

Por exemplo, isto volta ao topo da página:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Há duas opções para cada script:

- **Fixar na barra de ferramentas:** Adiciona um botão à barra de ferramentas, para que possa executar o script quando precisar. Se fixar vários scripts, o botão abre uma lista.
- **Executar no início do documento:** Executa o script antes de a página ser construída. Utilize esta opção para scripts que precisam de alterar algo antes de o YouTube carregar. Ainda não está disponível no computador.

Os scripts ativados também são executados sempre que uma página é carregada, incluindo os fixados. Passar de um vídeo para outro normalmente não carrega uma nova página, pelo que o script não volta a ser executado.

![Editor de estilos personalizados do NouTube com um estilo chamado Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Um estilo só precisa de um nome e de algum CSS.")
![Editor de scripts personalizados do NouTube com um script chamado Back to top fixado na barra de ferramentas](/screenshots/noutube/customization/script-editor.webp "Experimente um script com Executar antes de o guardar.")

## Importar um userscript

Quando carrega um ficheiro de userscript, o NouTube lê o nome e o momento em que deve ser executado. Ignora as regras `@match`, pelo que o script é executado no YouTube e no YouTube Music. Não disponibiliza as funções `GM_` de que alguns userscripts precisam, pelo que esses scripts podem não funcionar.

Um script pode ler e alterar tudo no YouTube, incluindo a sua conta, se tiver sessão iniciada. Adicione apenas scripts em que confia.

## Fazer uma cópia de segurança dos estilos e scripts

**Exportar definições**, em **Configurações → Importar & Exportar**, guarda os seus estilos e scripts juntamente com as configurações. Consulte [Sincronização e cópia de segurança](/pt/noutube/sync-and-backup/).

## Quando algo deixa de funcionar

O YouTube muda com frequência e, quando isso acontece, um estilo ou script pode deixar de funcionar. Utilize os interruptores em **Estilos e scripts do utilizador** para os desativar um a um e encontrar a causa. As regras curtas são as mais fáceis de corrigir.
