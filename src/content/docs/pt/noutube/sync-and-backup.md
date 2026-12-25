---
title: Sincronização e cópia de segurança
description: O que o NouTube sincroniza entre dispositivos, o que fica no seu dispositivo e como fazer e restaurar uma cópia de segurança das suas configurações.
sidebar:
  order: 8.5
---
Guarde gratuitamente um ficheiro de cópia de segurança ou utilize o plano pago opcional do NouTube para sincronizar os seus dispositivos. Nenhuma das opções inclui as suas sessões, pelo que terá de voltar a iniciar sessão nas suas contas num dispositivo novo.

## O que está incluído

Uma cópia de segurança são dois ficheiros, um para a biblioteca e outro para as configurações.

| | Cópia de segurança | Sincronização |
| --- | --- | --- |
| Biblioteca e pastas | Ficheiro da biblioteca | Sim |
| Configurações | Ficheiro das configurações | Sim |
| Estilos e scripts personalizados | Ficheiro das configurações | Sim |
| Lista de bloqueio | Ficheiro das configurações | Não |
| Histórico de reprodução | Não | Não |
| Fila | Não | Não |
| Ficheiros transferidos e pasta de transferências | Não | Não |
| Nome de utilizador e palavra-passe do proxy | Não | Não |

Os canais em **Feeds** vêm da sua biblioteca, por isso acompanham-na.

## Fazer uma cópia de segurança

**Configurações → Importar & Exportar**:

- **Exportar favoritos para uma lista** guarda a biblioteca com as respetivas pastas.
- **Exportar definições** guarda as configurações, a lista de bloqueio, os estilos e os scripts num ficheiro JSON.

![Página de importação e exportação do NouTube com três opções para importar e duas para exportar](/screenshots/noutube/sync-and-backup/import-export.webp "Exporte os dois ficheiros para guardar a biblioteca e as configurações.")

## Restaurar uma cópia de segurança

Na mesma página, utilize a opção que corresponde ao ficheiro:

- **Importar uma lista de ligação** aceita o ficheiro CSV. Os itens são **adicionados** à sua biblioteca.
- **Importar definições** aceita o ficheiro JSON. As configurações, a lista de bloqueio, os estilos e os scripts atuais são **substituídos**.

O NouTube avisa-o se o ficheiro contiver scripts personalizados ativados. Importe apenas ficheiros em que confia.

Para trazer subscrições e listas de reprodução de uma conta Google, consulte [Trazer as suas subscrições do YouTube](/pt/noutube/library/#trazer-as-suas-subscrições-do-youtube).

## Sincronizar os seus dispositivos

Abra **Configurações → Sincronizar** e inicie sessão numa conta do NouTube. **Plano atual** mostra se o seu plano inclui a sincronização. Depois, inicie sessão na mesma conta nos seus outros dispositivos. Toque em **Login NouTube** para iniciar sessão. Trata-se de uma conta do NouTube, não da sua conta Google.

As alterações de todos os seus dispositivos são combinadas. Se dois dispositivos alterarem a mesma coisa, o NouTube mantém a alteração que já está sincronizada e guarda uma cópia da versão deste dispositivo. Pode restaurar essa cópia a partir da página **Sincronizar**.

## Mudar para outra conta de sincronização

Se este dispositivo tiver dados de outra conta do NouTube, a sincronização fica em pausa até escolher:

- **Usar os dados desta conta:** Substitui o que está neste dispositivo.
- **Fundir este dispositivo com a conta:** Adiciona à conta o que só existe neste dispositivo.

Seja qual for a sua escolha, o NouTube guarda primeiro uma cópia de segurança deste dispositivo. Para a guardar em ficheiros, toque em **Exportar dados anteriores à mudança**.

Para saber como o NouTube trata os seus dados, leia a [política de privacidade](https://inks.page/p/privacy).
