---
title: Estilos e scripts personalizados
description: Adicione seu próprio CSS e JavaScript ao YouTube e ao YouTube Music no NouTube.
sidebar:
  order: 8
---
O NouTube tem opções para ocultar os Shorts, os comentários e outras partes do YouTube. Elas são explicadas em [Reprodução e modo sem distrações](/pt-br/noutube/playback/). Para todo o resto, você pode adicionar seu próprio CSS e JavaScript em **Configurações → CSS & Scripts do usuário**.

## Adicione um estilo

1. Toque em **Adicionar CSS** e digite um nome.
2. Escreva seu CSS ou toque no botão de pasta para carregar um arquivo.
3. Toque em **Salvar**.

Por exemplo, este código deixa as miniaturas dos vídeos em cinza:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Os estilos se aplicam tanto ao YouTube quanto ao YouTube Music. O YouTube usa páginas diferentes em celulares e computadores, então um estilo escrito para um pode não funcionar no outro.

## Adicione um script

1. Toque em **Adicionar script** e digite um nome.
2. Escreva seu JavaScript ou toque no botão de pasta para carregar um arquivo.
3. Toque em **Executar** para testar na página atual e depois em **Salvar**.

Por exemplo, este código volta ao topo da página:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Cada script tem duas opções:

- **Fixar na barra de ferramentas:** Adiciona um botão à barra de ferramentas, para você executar o script quando precisar. Se você fixar vários scripts, o botão abre uma lista.
- **Executar no início do documento:** Executa o script antes de a página ser montada. Use esta opção para scripts que precisam mudar algo antes de o YouTube carregar. Ela ainda não está disponível no desktop.

Os scripts ativados também são executados sempre que uma página é carregada, inclusive os fixados. Passar de um vídeo para outro geralmente não carrega uma nova página, então o script não é executado de novo.

![Editor de estilos personalizados do NouTube com um estilo chamado Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Um estilo só precisa de um nome e um pouco de CSS.")
![Editor de scripts personalizados do NouTube com um script chamado Back to top fixado na barra de ferramentas](/screenshots/noutube/customization/script-editor.webp "Teste um script com Executar antes de salvá-lo.")

## Importe um userscript

Quando você carrega um arquivo de userscript, o NouTube lê o nome e o momento em que ele deve ser executado. Ele ignora as regras `@match`, então o script é executado tanto no YouTube quanto no YouTube Music. Ele não oferece as funções `GM_` de que alguns userscripts precisam, então esses scripts podem não funcionar.

Um script pode ler e alterar tudo no YouTube, incluindo sua conta, se você tiver feito login. Adicione apenas scripts em que você confia.

## Faça backup dos seus estilos e scripts

**Exportar configurações**, em **Configurações → Importar & Exportar**, salva seus estilos e scripts junto com suas configurações. Consulte [Sincronização e backup](/pt-br/noutube/sync-and-backup/).

## Quando algo para de funcionar

O YouTube muda com frequência, e um estilo ou script pode parar de funcionar quando isso acontece. Use os botões de ativação em **CSS & Scripts do usuário** para desativá-los um por um e encontrar a causa. Regras curtas são as mais fáceis de corrigir.
