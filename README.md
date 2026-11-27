# NovJ Digital: portfólio

Este é o portfólio da NovJ Digital (antes JhemisonTech), que faz sites, lojas virtuais, sistemas, agendamento online e agentes de IA para pequenos negócios. É uma página única e fixa: não tem banco de dados nem login.

- **Endereço:** https://novj.web.app (o domínio próprio entra depois, veja abaixo).
- O endereço antigo, https://jhemisontech.web.app, foi apagado em 2026-11-18 e não funciona mais. Links antigos (Instagram, cartões etc.) precisam ser trocados pelo novo.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem build. A hospedagem é o Firebase Hosting.

## Arquivos

```
public/
  index.html        a página, nesta ordem: topo, "Você se identifica?", benefícios, serviços, projetos,
                    implantação + mensalidade, como funciona, sobre, confiança, perguntas, contato
  css/estilo.css    visual base (cores no topo do arquivo) e animações em CSS
  css/noite.css     visual "Noite e céu", por cima do estilo.css: topo com o site se montando, faixas azul-noite
  js/projetos.js    LISTA DE PROJETOS dos cards: título pelo nicho, benefício, convite, link e prints
  js/servicos.js    cards de "Serviços": texto, "ideal para" e mensagem do WhatsApp (sem preços: cada card pede orçamento)
  js/planos.js      textos das outras seções: dores, benefícios, implantação/mensalidade, como funciona,
                    confiança e perguntas frequentes
  js/conteudo.js    monta o HTML de cada seção acima a partir desses dados (usado por `npm run gerar`)
  scripts/gerar.mjs grava esse HTML direto no index.html (para o Google e quem está sem JavaScript)
  js/contato.js     WhatsApp, Instagram e e-mail (mude só aqui)
  js/pagina.js      monta os cards e preenche os contatos
  js/movimento.js   movimento ao rolar: blocos aparecem em sequência
  js/vitrine.js     animações do "Noite e céu" com GSAP (veja abaixo)
  img/logo-luz.png  logo (lâmpada + cérebro com a luz azul)
  img/og.jpg        imagem da prévia quando o link é enviado no WhatsApp
  img/prints/       prints dos sites: {id}-pc.jpg e {id}-cel.jpg
tests/              testes dos dados e da página (npm test)
docs/               design aprovado e plano de construção
```

## Visual "Noite e céu" (topo e animações)

- **Topo:** texto à esquerda e, à direita, a "obra": um site desenhado em HTML (sem print) que passa por
  **Conversa → Montagem → No ar** e troca de negócio a cada volta. Os negócios de exemplo (nome, botão, endereço e
  cores) ficam na lista `NEGOCIOS`, no começo do `js/vitrine.js`.
- **Números do topo** (`numeros-topo` no `index.html`): são escritos à mão e contam até o valor ao abrir.
  O de **"projetos funcionando"** precisa ser igual ao total de `projetos.js`: o teste avisa se ficar diferente.
- **Projetos:** no computador (mouse e tela de 1024 px ou mais) os cards andam de lado enquanto a pessoa rola,
  com contador e barra. No celular ficam em lista.
- **Detalhes:** títulos entram palavra por palavra, a linha do "Como funciona" se desenha ao rolar, luz que segue o
  mouse nos cards e botões principais "magnéticos".
- **GSAP e ScrollTrigger** vêm do cdnjs com versão fixa (3.12.5). A rolagem é a do navegador: a rolagem suave
  (Lenis) foi tirada porque travava a roda do mouse.
- Sem JavaScript, sem o GSAP ou com "reduzir movimento" ligado no aparelho, a página aparece completa e parada,
  com o site do topo já "No ar".

## Colocar um projeto novo

1. Publique o projeto e anote o link.
2. Gere os prints:
   - `img/prints/<id>-pc.jpg`: 1280×800, a tela do computador;
   - `img/prints/<id>-cel.jpg`: 390×844, a tela do celular.

   O Claude tem um script que tira os dois automaticamente. Se for tirar à mão, use a primeira tela do site, sem rolar.
3. Em `public/js/projetos.js`, copie um bloco e troque `id`, `titulo` (pelo tipo de negócio do cliente), `nome` (nome da demonstração), `frase` (o benefício), `etiquetas` (3 ou 4), `convite` ("Quero um sistema assim para...") e `url`.
4. Não coloque prints do painel administrativo: os cards mostram só as telas do site. Os prints de dentro do painel ficam fora do projeto, para não aparecerem na internet.
5. No topo do `index.html`, aumente o número de **"projetos funcionando"** (`data-contar` e o texto).
6. Rode **`npm run gerar`**: ele grava os cards no `index.html`. Depois rode `npm test`. Ele confere se todo print citado existe e **avisa se você esqueceu de rodar o `gerar`** ou de mudar o número do topo.

## Mudar um texto da página

- **Serviços:** `public/js/servicos.js`.
- **Dores, benefícios, implantação e mensalidade, como funciona, confiança e perguntas:** `public/js/planos.js`.
- **Contatos:** `public/js/contato.js`.

Depois rode `npm run gerar` e `npm test`. O título e as frases do topo ficam direto no `index.html`.

> Os cards, os serviços e o contato ficam escritos direto no HTML de propósito: assim o Google e quem abre a página sem JavaScript já veem tudo. Na aba **Painel** de cada card o botão vira "Pedir acesso ao painel" (os painéis pedem login de propósito: quem quer ver, pede).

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
