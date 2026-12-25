---
title: Sincronização e backup
description: O que o NouTube sincroniza entre dispositivos, o que fica no seu dispositivo e como fazer backup das configurações e restaurá-las.
sidebar:
  order: 8.5
---
Salve um arquivo de backup de graça ou use o plano pago opcional do NouTube para sincronizar seus dispositivos. Nenhum dos dois inclui seus logins, então você precisará entrar nas suas contas de novo em um dispositivo novo.

## O que está incluído

Um backup são dois arquivos, um para sua biblioteca e outro para suas configurações.

| | Backup | Sincronização |
| --- | --- | --- |
| Biblioteca e pastas | Arquivo da biblioteca | Sim |
| Configurações | Arquivo de configurações | Sim |
| Estilos e scripts personalizados | Arquivo de configurações | Sim |
| Lista de bloqueio | Arquivo de configurações | Não |
| Histórico de reprodução | Não | Não |
| Fila | Não | Não |
| Arquivos baixados e pasta de downloads | Não | Não |
| Nome de usuário e senha do proxy | Não | Não |

Os canais em **Feeds** vêm da sua biblioteca, então vão junto com ela.

## Faça um backup

**Configurações → Importar & Exportar**:

- **Exportar favoritos para um arquivo CSV** salva sua biblioteca com as pastas.
- **Exportar configurações** salva suas configurações, lista de bloqueio, estilos e scripts em um arquivo JSON.

![Página de importação e exportação do NouTube com três opções para importar e duas para exportar](/screenshots/noutube/sync-and-backup/import-export.webp "Exporte os dois arquivos para guardar sua biblioteca e suas configurações.")

## Restaure um backup

Na mesma página, use a opção que corresponde ao arquivo:

- **Importar uma lista de links** aceita o arquivo CSV. Os itens são **adicionados** à sua biblioteca.
- **Importar configurações** aceita o arquivo JSON. Suas configurações, lista de bloqueio, estilos e scripts atuais são **substituídos**.

O NouTube avisa se o arquivo contiver scripts personalizados ativados. Importe apenas arquivos em que você confia.

Para trazer inscrições e playlists de uma conta do Google, consulte [Traga suas inscrições do YouTube](/pt-br/noutube/library/#traga-suas-inscrições-do-youtube).

## Sincronize seus dispositivos

Abra **Configurações → Sincronizar** e faça login em uma conta do NouTube. **Plano atual** mostra se o seu plano inclui a sincronização. Depois, faça login na mesma conta nos seus outros dispositivos. Toque em **Login NouTube** para fazer login. É uma conta do NouTube, não sua conta do Google.

As alterações de todos os seus dispositivos são mescladas. Se dois dispositivos alterarem a mesma coisa, o NouTube mantém a alteração que já está sincronizada e salva uma cópia da versão deste dispositivo. Você pode restaurar essa cópia na página **Sincronizar**.

## Mude para outra conta de sincronização

Se este dispositivo tiver dados de outra conta do NouTube, a sincronização fica pausada até você escolher:

- **Usar dados desta conta:** Substitui o que está neste dispositivo.
- **Vincular este dispositivo à conta:** Adiciona à conta o que só existe neste dispositivo.

Seja qual for a escolha, o NouTube guarda antes um backup deste dispositivo. Para salvá-lo em arquivos, toque em **Exportar dados anteriores à mudança**.

Para saber como o NouTube trata seus dados, leia a [política de privacidade](https://inks.page/p/privacy).
