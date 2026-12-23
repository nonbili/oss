---
title: Sincronização e cópia de segurança
description: O que o Nora sincroniza entre dispositivos, o que fica no seu dispositivo e como fazer e restaurar uma cópia de segurança das suas configurações.
sidebar:
  order: 8.5
---
Guarde gratuitamente um ficheiro de cópia de segurança ou utilize o plano pago opcional do Nora para sincronizar os seus dispositivos. Nenhuma das opções inclui as suas sessões, pelo que terá de voltar a iniciar sessão nas suas contas num dispositivo novo.

## O que está incluído

| | Cópia de segurança | Sincronização |
| --- | --- | --- |
| Configurações e nomes dos perfis | Sim | Sim |
| Marcadores | Sim | Sim |
| Estilos e scripts personalizados | Sim | Sim |
| Fontes e linhas do tempo do Feed | Sim | Sim |
| Publicações do Feed e multimédia guardada | Não | Não |
| Sessões e cookies | Não | Não |
| Nome de utilizador e palavra-passe do proxy | Não | Não |
| Pasta de transferências | Não | Não |
| Limites de utilização | Não | Não |

## Fazer uma cópia de segurança

Abra **Configurações → Cópia de segurança** e toque em **Exportar configurações**. O Nora guarda um ficheiro JSON que pode conservar ou passar para outro dispositivo.

Para levar apenas as fontes do Feed, ou utilizá-las noutra aplicação, [exporte-as antes em OPML](/pt/nora/feed/).

## Restaurar uma cópia de segurança

Toque em **Importar configurações** na mesma página e escolha o ficheiro.

- As suas configurações, marcadores, estilos e scripts atuais são **substituídos**.
- As fontes do Feed que estão no ficheiro são **adicionadas** às que já tem.

O Nora avisa-o se o ficheiro contiver scripts personalizados ativados. Importe apenas ficheiros em que confia.

## Sincronizar os seus dispositivos

Abra **Configurações → Sincronização** e inicie sessão numa conta do Nora. **Plano atual** mostra se o seu plano inclui a sincronização. Depois, inicie sessão na mesma conta nos seus outros dispositivos.

As alterações de todos os seus dispositivos são combinadas. Se dois dispositivos alterarem a mesma coisa, o Nora mantém a alteração que já está sincronizada e guarda uma cópia da versão deste dispositivo. Pode restaurar essa cópia a partir da página **Sincronização**.

## Mudar para outra conta de sincronização

Se este dispositivo tiver dados de outra conta do Nora, a sincronização fica em pausa até escolher:

- **Utilizar os dados desta conta:** Substitui o que está neste dispositivo.
- **Juntar este dispositivo à conta:** Adiciona à conta o que só existe neste dispositivo.

Seja qual for a sua escolha, o Nora guarda primeiro uma cópia de segurança deste dispositivo.

Para saber como o Nora trata os seus dados, leia a [política de privacidade](https://inks.page/p/privacy).
