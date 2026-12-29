# NovJ Digital: portfólio

Este é o portfólio da NovJ Digital (antes JhemisonTech), que faz sites, lojas virtuais, sistemas, agendamento online e agentes de IA para pequenos negócios. É uma página única e fixa: não tem banco de dados nem login.

- **Endereço:** https://novj.web.app (o domínio próprio entra depois, veja abaixo).
- O endereço antigo, https://jhemisontech.web.app, foi apagado em 2026-11-18 e não funciona mais. Links antigos (Instagram, cartões etc.) precisam ser trocados pelo novo.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem build. A hospedagem é o Firebase Hosting.

## Arquivos

```
public/
  index.html        a página, nesta ordem: topo, projetos, serviços, como funciona (etapas, contratação e o que
                    fica combinado), perguntas, sobre, contato
  css/estilo.css    visual "Editorial Linho Minimalista": cores (no topo do arquivo) e quase todo o layout
  css/noite.css     vem depois: topo com o site se montando, linha do "Como funciona" e faixas escuras
                    (o nome é do visual antigo)
  js/projetos.js    LISTA DE PROJETOS dos cards: título pelo nicho, benefício, link e prints
  js/servicos.js    "Serviços": texto, listas e mensagem do WhatsApp (sem preços)
  js/planos.js      etapas, contratação, o que fica combinado e perguntas frequentes
  js/conteudo.js    monta o HTML de cada seção a partir desses dados (usado por `npm run gerar`)
  js/contato.js     WhatsApp, Instagram e e-mail
  js/pagina.js      print ampliado, "Ver todos" no celular e abas do painel
  js/movimento.js   blocos que aparecem de leve ao rolar
  js/vitrine.js     o site se montando no topo e a linha do "Como funciona"
  img/icone-novj.svg  logo e favicon (lâmpada + cérebro, com a luz em ocre); o .png é a reserva do favicon
  img/previa-linho.jpg  imagem da prévia quando o link é enviado no WhatsApp
  img/prints/       prints dos sites: {id}-pc.jpg e {id}-cel.jpg
scripts/gerar.mjs   grava o HTML no index.html (para o Google e quem está sem JavaScript)
tests/              testes dos dados e da página (npm test)
docs/               documentação detalhada (PROJETO.md), design e plano da primeira versão
```

## Visual "Editorial Linho Minimalista"

- **Cores:** fundo linho, cards marfim, texto grafite, terracota nos botões e sálvia no selo "Sistema no ar". Sem
  sombras nem brilhos. Os valores ficam no começo do `estilo.css`.
- **Topo:** à direita, um site desenhado em HTML passa por **Conversa → Montagem → No ar**, uma vez para cada negócio
  da lista `NEGOCIOS` (`js/vitrine.js`), e para. A barra da janela mostra a etapa
  ("etapa 1 · briefing"), sem endereço. Clicar em uma etapa mostra ela por 6 segundos, e o ciclo segue dali.
- **Projetos:** grade de 2 colunas a partir de 900 px. Abaixo disso, os cards ficam lado a lado e encaixam ao deslizar (só CSS).
  A ordem é a do `projetos.js`: Agendanov, sites, sistemas sob medida e lojas online.
- **Botão flutuante do WhatsApp:** só até 600 px de largura.
- **GSAP e ScrollTrigger** vêm do cdnjs com versão fixa (3.12.5). A rolagem é a do navegador.
- Sem JavaScript, sem o GSAP ou com "reduzir movimento" ligado, a página aparece completa.

## Colocar um projeto novo

1. Publique o projeto e anote o link.
2. Gere os prints:
   - `img/prints/<id>-pc.jpg`: 1280×800, a tela do computador;
   - `img/prints/<id>-cel.jpg`: 390×844, a tela do celular.
   - A tela do Restaurante Modelo é um exemplo desenhado em `scripts/modelos/restaurante.html` (`restaurante-pc.jpg` e `restaurante-cel.jpg`).

   O Claude tem um script que tira os dois automaticamente. Se for tirar à mão, use a primeira tela do site, sem rolar.
3. Em `public/js/projetos.js`, copie um bloco e troque `id`, `titulo` (pelo tipo de negócio do cliente), `nome` (nome da demonstração), `frase` (o benefício), `etiquetas` (3 ou 4) e `mensagem`. Use `url` e `rotulo: "Sistema no ar"` só se o sistema estiver publicado; sem eles, o card aparece como "Protótipo".
4. Não coloque prints do painel administrativo: os cards mostram só as telas do site. Os prints de dentro do painel ficam fora do projeto, para não aparecerem na internet.
5. Rode **`npm run gerar`**: ele grava os cards no `index.html`. Depois rode `npm test`. Ele confere se todo print citado existe e **avisa se você esqueceu de rodar o `gerar`**. A lista de projetos esperada fica em `tests/dados.test.js`.

## Mudar um texto da página

- **Serviços:** `public/js/servicos.js`.
- **Como funciona, implantação e mensalidade, o que fica combinado e perguntas:** `public/js/planos.js`.
- **Contatos:** `public/js/contato.js`.

Depois rode `npm run gerar` e `npm test`. O título e as frases do topo ficam direto no `index.html`.

> Os cards, os serviços e o contato ficam escritos direto no HTML de propósito: assim o Google e quem abre a página sem JavaScript já veem tudo. A aba **Painel** e o botão "Pedir acesso ao painel" só existem em cards com prints do painel; hoje nenhum tem.

## Testar no computador

- Abra `public/index.html` com a extensão **Live Server** do VS Code. Com dois cliques não funciona, por causa dos `import`.
- Rode `npm test` para os testes dos dados. Precisa só do Node 22.

## Publicar

Faça o commit e o `git push` primeiro (o código fica no GitHub em `JhemisonSSz/jhemisontech-portfolio`) e depois publique, **sempre com `--project`**. O projeto no Firebase se chama `novjdigital` (o nome aparece como NovJ Digital no console). O portfólio fica no site `novj` (novj.web.app), e o `firebase.json` já aponta para ele.

```
firebase deploy --project novj --only hosting
```

## Ligar um domínio próprio (quando tiver)

1. No console do Firebase, abra o site **novj** em **Hosting → Adicionar domínio personalizado** e digite o domínio.
2. O Firebase mostra os registros de DNS (um TXT e um ou dois A). Copie e cole na Hostinger, em **Domínios → DNS / Nameservers**.
3. Espere a verificação, que pode levar algumas horas. O cadeado HTTPS vem sozinho.
4. No `public/index.html`, troque `https://novj.web.app/` pelo domínio novo em `canonical`, `og:url`, `og:image` e nos dados para o Google (JSON-LD). Depois publique de novo.
