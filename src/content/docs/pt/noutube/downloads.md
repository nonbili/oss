---
title: Transferências
description: Guarde vídeos do YouTube ou apenas o som com o NouTube, escolha a resolução, fixe o formato habitual e resolva transferências que falham.
sidebar:
  order: 3.7
---
O NouTube pode guardar um vídeo, ou apenas o som, num ficheiro que pode reproduzir sem ligação. Transfira apenas vídeos que tenha autorização para guardar.

## Transferir um vídeo

Há várias formas de começar:

- **Na página do vídeo:** Toque no botão de transferência na barra de ferramentas.
- **Numa lista:** Abra o menu **⋮** de um vídeo no YouTube e toque em **Download**. Uma lontra 🦦 assinala os itens que o NouTube adiciona.
- **Com uma ligação:** Abra **⋮ → Ferramentas** na barra de ferramentas e cole o endereço do vídeo.

No Android e no computador, toque no ícone de transferência ao lado de um formato. No iOS não há formatos para escolher. O NouTube guarda um único ficheiro MP4.

A partir de uma ligação, o NouTube transfere um só vídeo, não listas de reprodução inteiras.

![Painel de transferência do NouTube com a melhor qualidade, 1080p, 720p e dois formatos de áudio](/screenshots/noutube/downloads/formats.webp "Escolha um formato para iniciar a transferência.")
![Menu de um vídeo do YouTube com Download, Star e Add to queue assinalados com uma lontra](/screenshots/noutube/downloads/video-menu.webp "Transfira a partir de uma lista sem abrir o vídeo.")

## Escolher um formato

Os formatos estão disponíveis no Android e no computador.

| Formato | O que obtém |
| --- | --- |
| **Melhor qualidade** | A resolução mais alta disponível. Aparece quando o vídeo ultrapassa 1080p. |
| **1080p** / **720p** | Vídeo com som nessa resolução |
| **Áudio** | O melhor som que o YouTube tem, sem conversão. O tipo de ficheiro pode variar. |
| **Áudio (mp3)** | O som convertido em MP3, para leitores que precisem desse formato |

**Mostrar todos os formatos** apresenta cada resolução com o tipo de ficheiro e o tamanho aproximado.

Se quiser sempre o mesmo formato, toque no pino ao lado. Fica no topo nos vídeos seguintes. Quando um vídeo não o tem, o NouTube oferece a resolução inferior mais próxima.

![Painel de transferência do NouTube com uma transferência concluída e 1080p fixado acima dos outros formatos](/screenshots/noutube/downloads/pinned.webp "O formato fixado aparece primeiro.")

## Encontrar os ficheiros

Os ficheiros vão para a pasta de transferências do dispositivo. Para usar outra no Android ou no computador, toque em **Navegar** ao lado de **Pasta**.

**Histórico de descargas** mostra o progresso de cada transferência. Quando terminar, toque em **Abrir** para reproduzir. No iOS, toque em **Exportar** para guardar ou partilhar o ficheiro, antes de retirar a transferência da lista.

A lista começa vazia sempre que abre o NouTube. No Android e no computador, limpá-la não elimina os ficheiros.

## Ocultar o botão de transferência

Vá a **Configurações → Aparência** e desative **Show Download button in toolbar**. Pode continuar a transferir a partir do menu **⋮** de um vídeo ou de **Ferramentas**.

## Quando uma transferência falha

O YouTube muda com frequência e isso pode impedir as transferências. No Android e no computador, abra primeiro **Configurações → Ferramentas → Atualizar yt-dlp** e tente novamente. O yt-dlp é a ferramenta que o NouTube utiliza para transferir.

- **O YouTube requer uma sessão iniciada para este vídeo.** O vídeo é privado, só para membros ou tem restrição de idade. Inicie sessão no YouTube dentro do NouTube e ative **Utilizar os meus cookies**. Isto pode terminar a sua sessão no YouTube e a sua conta pode ser sinalizada, por isso mantenha a opção desativada para outros vídeos. Não está disponível no iOS.
- **O YouTube recusou esta descarga.** Este vídeo não pode ser transferido de momento. A maioria dos outros continua a funcionar.
- **Esse formato já não está disponível.** Carregue novamente os formatos e escolha outro.
- **Não foi possível aceder ao YouTube.** Verifique a sua ligação. Se utilizar um proxy no NouTube, as transferências também passam por ele.
