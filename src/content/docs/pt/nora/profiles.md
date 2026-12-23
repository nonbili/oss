---
title: Perfis e contas
description: Utilize várias contas no mesmo site com os perfis do Nora, separe as sessões por site e navegue sem iniciar sessão.
sidebar:
  order: 3.6
---
Cada perfil tem os seus próprios cookies e dados de sites. Inicie sessão com uma conta num perfil e com outra num segundo perfil, e ambas as sessões se mantêm iniciadas. Também pode manter um perfil sem sessão iniciada.

## Adicionar um perfil

Abra **Configurações → Perfis e Sessões** e toque em **+**. Dê ao perfil um nome e uma cor, para conseguir distinguir as respetivas guias.

O menu **⋮** ao lado de cada perfil tem estas ações:

- **Editar:** Altere o nome ou a cor.
- **Exportar cookies do perfil:** Guarde os cookies do perfil num ficheiro. O ficheiro pode conter sessões iniciadas, por isso não o partilhe.
- **Limpar dados:** Termine sessão em todos os sites neste perfil e feche as respetivas guias.
- **Apagar:** Remova o perfil, os respetivos dados e guias. O perfil Default não pode ser eliminado.

![Configurações de Perfis e Sessões do Nora com quatro perfis, Um perfil por site e Ocultar pedidos de início de sessão](/screenshots/nora/profiles/settings.webp "Os seus perfis, com as configurações de sessão por baixo.")
![Página de nova guia do Nora com os perfis Automático, Default, Work e Personal acima da lista de sites](/screenshots/nora/profiles/new-tab.webp "Escolha um perfil no topo de uma nova guia e, depois, abra um site.")

## Escolher um perfil para uma guia

- **Nova guia:** Escolha um perfil no topo da página antes de abrir um site.
- **Guia já aberta:** Escolha **Reabrir no perfil** no menu **⋮**. No computador, a opção está no menu da guia.
- **Ligação numa página:** Prima longamente a ligação e escolha **Abrir no perfil**.

As ligações que abre a partir de uma guia ficam no perfil dessa guia.

![Janela Reabrir guia no perfil do Nora, com Default selecionado para uma página do Bluesky](/screenshots/nora/profiles/reopen.webp "Mude a página atual para outra conta.")

## Separar todos os sites automaticamente

Ative **Um perfil por site** em **Configurações → Perfis e Sessões** para dar a cada site a sua própria sessão sem ter de criar perfis. A opção está desativada por predefinição.

As novas guias passam então a utilizar **Automático**. Uma ligação aberta a partir de um site fica na sessão desse site, mesmo que leve a outro. Pode continuar a escolher um dos seus próprios perfis para qualquer guia.

Toque em **Gerir perfis automáticos** para ver estas sessões e eliminar as de que já não precisa. Ao eliminar uma, termina a sessão nesse site.

## Navegar sem iniciar sessão

Ative **Ocultar pedidos de início de sessão** em **Configurações → Perfis e Sessões**. O Nora adiciona um perfil anónimo que oculta os avisos para iniciar sessão e abrir na aplicação no Facebook, Instagram, Threads, Tumblr e X. Os seus outros perfis não mudam.

Neste perfil, o Instagram abre na versão para computador, para que possa continuar a percorrer as publicações de uma conta pública e reproduzi-las. Se um site não funcionar bem desta forma, desative **Ocultar pedidos de início de sessão neste site** no respetivo menu **⋮**.

Para encontrar publicações públicas, abra **⋮ → Ferramentas → Procurar** e utilize **Procurar publicações públicas**. A pesquisa é feita numa rede de cada vez através do DuckDuckGo.

Este modo oculta avisos. Não oculta o seu endereço IP nem desbloqueia contas privadas.

## Iniciar sessão com um cookie

Alguns sites não permitem iniciar sessão dentro de uma aplicação. Se isso acontecer, copie a sua sessão de um navegador no computador:

1. Num computador, inicie sessão no site. Depois, copie o cabeçalho `Cookie` do pedido da página a partir das ferramentas de programador do navegador, ou exporte um ficheiro `cookies.txt` com uma extensão do navegador.
2. No Nora, abra o mesmo site numa guia.
3. Abra **⋮ → Ferramentas → Dados do site** e toque em **Injetar cookie**.
4. Escolha um perfil e cole o cabeçalho ou importe o ficheiro.

Qualquer pessoa que tenha estes cookies pode utilizar a sua conta. Não os partilhe e elimine as cópias quando terminar.

![Ferramentas de Dados do site do Nora com botões para Exportar cookies.txt, Injetar cookie e Limpar dados do site](/screenshots/nora/profiles/site-data.webp "Exporte, injete ou limpe os cookies do site que está aberto.")
