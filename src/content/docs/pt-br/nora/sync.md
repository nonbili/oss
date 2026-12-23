---
title: Sincronização e backup
description: O que o Nora sincroniza entre dispositivos, o que fica no seu dispositivo e como fazer backup das configurações e restaurá-las.
sidebar:
  order: 8.5
---
Salve um arquivo de backup de graça ou use o plano pago opcional do Nora para sincronizar seus dispositivos. Nenhum dos dois inclui seus logins, então você precisará entrar nas suas contas de novo em um dispositivo novo.

## O que está incluído

| | Backup | Sincronização |
| --- | --- | --- |
| Configurações e nomes dos perfis | Sim | Sim |
| Favoritos | Sim | Sim |
| Estilos e scripts personalizados | Sim | Sim |
| Fontes e linhas do tempo do Feed | Sim | Sim |
| Posts do Feed e mídia salva | Não | Não |
| Logins e cookies | Não | Não |
| Nome de usuário e senha do proxy | Não | Não |
| Pasta de downloads | Não | Não |
| Limites de uso | Não | Não |

## Faça um backup

Abra **Configurações → Backup** e toque em **Exportar configurações**. O Nora salva um arquivo JSON que você pode guardar ou passar para outro dispositivo.

Para levar só as fontes do Feed, ou usá-las em outro app, [exporte-as como OPML](/pt-br/nora/feed/).

## Restaure um backup

Toque em **Importar configurações** na mesma página e escolha o arquivo.

- Suas configurações, favoritos, estilos e scripts atuais são **substituídos**.
- As fontes do Feed que estão no arquivo são **adicionadas** às que você já tem.

O Nora avisa se o arquivo contiver scripts personalizados ativados. Importe apenas arquivos em que você confia.

## Sincronize seus dispositivos

Abra **Configurações → Sincronização** e faça login em uma conta do Nora. **Plano atual** mostra se o seu plano inclui a sincronização. Depois, faça login na mesma conta nos seus outros dispositivos.

As alterações de todos os seus dispositivos são mescladas. Se dois dispositivos alterarem a mesma coisa, o Nora mantém a alteração que já está sincronizada e salva uma cópia da versão deste dispositivo. Você pode restaurar essa cópia na página **Sincronização**.

## Mude para outra conta de sincronização

Se este dispositivo tiver dados de outra conta do Nora, a sincronização fica pausada até você escolher:

- **Usar os dados desta conta:** Substitui o que está neste dispositivo.
- **Mesclar este dispositivo à conta:** Adiciona à conta o que só existe neste dispositivo.

Seja qual for a escolha, o Nora guarda antes um backup deste dispositivo.

Para saber como o Nora trata seus dados, leia a [política de privacidade](https://inks.page/p/privacy).
