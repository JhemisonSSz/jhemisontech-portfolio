# NovJ Digital: documentação detalhada do projeto

Retrato do projeto em 28/12/2026, com a página de sete seções e o visual "Editorial Linho Minimalista". O [README](../README.md) é o guia rápido do dia a dia; este arquivo explica como tudo funciona por dentro.

## 1. Resumo

| Item | Valor |
|---|---|
| O que é | Portfólio da NovJ Digital (antes JhemisonTech e, por um período, NOVAA On) |
| Público | Pequenos negócios e profissionais autônomos |
| Objetivo | Mostrar serviços e projetos e levar o visitante a pedir orçamento pelo WhatsApp |
| Formato | Página única e estática, sem banco de dados, login ou formulário |
| Endereço | https://novj.web.app |
| Tecnologia | HTML, CSS e JavaScript puros, sem etapa de build e sem dependências npm |
| Animações | GSAP e ScrollTrigger 3.12.5, pelo cdnjs |
| Fonte dos títulos | Bricolage Grotesque, pelo Google Fonts; o resto usa a fonte do sistema |
| Hospedagem | Firebase Hosting: projeto `novjdigital`, site `novj` |
| Código | `JhemisonSSz/jhemisontech-portfolio`, no GitHub |
| Testes | 46, com o executor nativo do Node |

## 2. Como o projeto funciona

Os textos ficam em arquivos de dados. Um gerador transforma esses dados em HTML e grava o resultado no `index.html`:

```
projetos.js ─┐
servicos.js ─┤
planos.js   ─┼─> conteudo.js ──> scripts/gerar.mjs ──> public/index.html
contato.js  ─┘   (monta o HTML)   (npm run gerar)      (o que vai ao ar)
```

O HTML gerado fica entre marcadores como estes:

```html
<!-- gerar:servicos --> ... <!-- /gerar:servicos -->
```

São 8 regiões: `topo-cta`, `projetos`, `servicos`, `passos`, `contratacao`, `perguntas`, `contato` e `zap-flutuante`.

**Não edite à mão o que está entre os marcadores:** o próximo `npm run gerar` apaga a mudança. Se um marcador faltar, ou sobrar um que não existe mais, o gerador para com um erro.

O conteúdo é gravado no HTML para que o Google e quem está sem JavaScript vejam a página completa. O `esc()` do `conteudo.js` protege os caracteres especiais dos textos.

## 3. Estrutura de arquivos

```
.
├── public/                  tudo o que vai para a internet
│   ├── index.html           a página
│   ├── css/
│   │   ├── estilo.css       cores e quase todo o layout
│   │   └── noite.css        topo, linha das etapas e faixas escuras
│   ├── js/
│   │   ├── projetos.js      dados dos projetos
│   │   ├── servicos.js      dados dos serviços
│   │   ├── planos.js        etapas, contratação e perguntas
│   │   ├── contato.js       contatos e links do WhatsApp
│   │   ├── conteudo.js      transforma os dados em HTML
│   │   ├── pagina.js        cliques: abas, print ampliado, "Ver todos"
│   │   ├── carrossel.js     carrossel dos projetos
│   │   ├── movimento.js     blocos que aparecem ao rolar
│   │   └── vitrine.js       site se montando e linha das etapas
│   └── img/                 logo, foto, imagem de prévia e prints/
├── scripts/gerar.mjs        grava o conteúdo no index.html
├── tests/                   cinco arquivos de teste
├── docs/                    design e plano originais, e este arquivo
├── firebase.json            site, pasta publicada e cache
├── .firebaserc              apelidos do projeto no Firebase
└── package.json             comandos "test" e "gerar"
```

Pastas que existem só neste computador, fora do Git: `prints-painel-nao-usados/`, `referencias-instagram/`, `prototipos/` (estudos do topo novo), `.superpowers/` e `.firebase/`.

## 4. Seções da página

| # | Seção | `id` | De onde vem o texto |
|---|---|---|---|
| 1 | Topo | `topo` | `index.html`; os botões vêm do `conteudo.js` |
| 2 | Projetos | `projetos` | `projetos.js` → `PROJETOS` (6) |
| 3 | Serviços | `servicos` | `servicos.js` → `SERVICOS` (5) |
| 4 | Como funciona | `como-funciona` | `planos.js` → `PASSOS` (4), `CONTRATACAO` (3) e `CONFIANCA` (4) |
| 5 | Perguntas frequentes | `perguntas` | `planos.js` → `PERGUNTAS` (5) |
| 6 | Sobre | `sobre` | `index.html` |
| 7 | Contato | `contato` | Textos no `conteudo.js`, dados no `contato.js` |

Os títulos e subtítulos de projetos, serviços e "Como funciona" ficam no `index.html`. Até 600 px de largura, há também um botão flutuante do WhatsApp.

### Serviços

| Serviço | Botão |
|---|---|
| Sites profissionais | Falar sobre um site |
| Lojas virtuais | Falar sobre loja virtual |
| Sistemas sob medida | Pedir sistema sob medida |
| Agendamento online | Conhecer agendamento online |
| Agentes de IA e automações | Falar sobre automação |

A página não mostra preços, por decisão de projeto: cada botão abre o WhatsApp com uma mensagem pronta.

### Projetos

| `id` | Título | Nome | Tipo | Link |
|---|---|---|---|---|
| `agendanov` | Agendamento Online para Qualquer Negócio | Agendanov | Sistema no ar | https://agendanov.web.app/ |
| `serena` | Site para Clínicas Odontológicas | Clínica Modelo | Protótipo | não |
| `espetaria` | Cardápio Digital com Pedido pelo WhatsApp | Restaurante Modelo | Protótipo | não |
| `barbearia` | Sistema para Barbearias e Salões | Barbearia Modelo | Protótipo | não |
| `volt` | Sistema para Academias | Academia Modelo | Protótipo | não |
| `loja` | Loja Virtual com PDV e Estoque | Loja Modelo | Protótipo | não |

Todo card tem o link "Pedir algo parecido", que abre o WhatsApp, um print de computador e um de celular. O código também aceita prints do painel, em abas "Site | Painel", mas hoje nenhum projeto usa: os campos `painel` estão vazios.

## 5. JavaScript

- **`pagina.js`**: controla as abas dos cards, amplia prints em um `<dialog>` (também pelo teclado, com Enter ou Espaço) e encurta as listas de serviços no celular. Se os cards não estiverem no HTML, ele os monta como reserva.
- **`carrossel.js`**: mostra os projetos lado a lado, girando sem parar, como uma roda: depois do último vem o primeiro, sem emenda (a lista é repetida uma vez, fora do teclado e do leitor de tela). A velocidade é a `VELOCIDADE`, em pixels por segundo. Para com o mouse ou o dedo em cima, foco do teclado, print ampliado ou a seção fora da tela, e dá para arrastar para os dois lados. Gira também com "reduzir movimento" (decisão de dezembro de 2026: há celulares que mandam esse aviso sem a pessoa ter pedido); o resto da página respeita o aviso. Sem JavaScript, os projetos aparecem em grade.
- **`movimento.js`**: usa `IntersectionObserver` para mostrar os blocos ao rolar, com 70 ms entre itens do mesmo grupo.
- **`vitrine.js`**: cuida da "obra", o site desenhado em HTML que passa por Conversa → Montagem → No ar, uma vez para cada negócio da lista `NEGOCIOS`. Com o GSAP, faz também a entrada do topo e a linha do "Como funciona".

**Quando algo falta:** sem JavaScript, o conteúdo aparece completo. Sem o GSAP, só a linha do "Como funciona" não aparece; a entrada do topo fica por conta do CSS. Com "reduzir movimento" ligado no aparelho, `movimento.js` e `vitrine.js` não animam nada.

## 6. Visual

O estilo se chama "Editorial Linho Minimalista": bordas finas, muito respiro e nenhuma sombra. O `noite.css` é carregado depois do `estilo.css`; o nome vem do visual anterior.

| Variável | Cor | Uso |
|---|---|---|
| `--fundo` | `#f4f1ea` | Fundo da página |
| `--superficie` | `#faf8f4` | Cards e janelas |
| `--borda` | `#e3ddd2` | Fios e contornos |
| `--borda-forte` | `#8f8a7f` | Contorno de botões |
| `--texto` e `--ancora` | `#1c1f1d` | Texto principal; faixas escuras do contato e rodapé |
| `--texto-suave` | `#5a625e` | Texto secundário |
| `--acento` | `#b85d3b` | Terracota: sublinhados e traços |
| `--acento-botao` | `#b45a38` | Fundo dos botões |
| `--acento-apoio` | `#3b594b` | Sálvia: selo "Sistema no ar", ícones |

O logo tem uma cor só dele: a luz da lâmpada é ocre, `#d9a441`. No Instagram e em materiais antigos ela ainda pode aparecer azul.

O `--acento-botao` existe porque texto branco sobre o terracota exato fica em 4,498:1, logo abaixo do mínimo de 4,5:1. Os testes conferem o contraste das principais combinações.

As principais larguras em que o layout muda são 600, 900 e 960 px.

## 7. Google e prévia de links

O `<head>` do `index.html` traz título, descrição, endereço canônico, dados Open Graph (a prévia no WhatsApp, com `img/previa-linho.jpg` de 1200×630) e dados estruturados `ProfessionalService`. A cidade, Itamaraju (BA), aparece só nos dados estruturados, de propósito: o texto da página atende o Brasil todo.

## 8. Comandos

O README pede Node 22; os testes também passaram no Node 24. Não é preciso rodar `npm install`.

Gravar os dados no `index.html`:

```bash
npm run gerar
```

Rodar os testes:

```bash
npm test
```

Para ver a página, abra `public/index.html` com o Live Server do VS Code. Com dois cliques no arquivo não funciona, por causa dos módulos `import`.

## 9. Testes

| Arquivo | Testes | O que confere |
|---|---|---|
| `conteudo.test.js` | 17 | HTML em dia, marcadores, seções, textos, ausência de preços, links externos, escape, SEO |
| `dados.test.js` | 9 | Contatos, links do WhatsApp, campos dos projetos, existência dos prints |
| `movimento.test.js` | 4 | Conteúdo visível sem JavaScript, "reduzir movimento" |
| `noite.test.js` | 11 | Paleta, contraste, topo, grade, carrossel, botão flutuante, animações, peso do logo, imagem de prévia |
| `planos.test.js` | 5 | Quantidade e ordem dos itens de cada seção |

Vários testes fixam textos e quantidades. Se você mudar um deles de propósito, atualize também o teste. Eles leem os arquivos, mas não abrem um navegador: confira o visual e as animações à mão.

## 10. Tarefas comuns

| Quero mudar | Onde |
|---|---|
| Telefone, Instagram ou e-mail | `contato.js`, e também telefone e e-mail nos dados estruturados do `index.html` |
| Um serviço | `servicos.js` |
| Um projeto | `projetos.js` |
| Etapas, contratação, o que fica combinado ou perguntas | `planos.js` |
| Título e textos do topo, ou "Sobre" | `index.html` |
| Negócios da animação do topo | `NEGOCIOS`, no `vitrine.js` |

Depois de mudar os dados, rode `npm run gerar` e `npm test`.

**Projeto novo:** salve os prints em `public/img/prints/` como `<id>-pc.jpg` (1280×800) e `<id>-cel.jpg` (390×844 ou o dobro), acrescente o bloco em `projetos.js` e inclua o projeto na lista esperada em `tests/dados.test.js`.

## 11. Publicação

1. Rode `npm run gerar` e `npm test`.
2. Faça o commit e o `git push`.
3. Publique:

```bash
firebase deploy --project novj --only hosting
```

O `novj` do comando é um apelido para o projeto `novjdigital`. Só a pasta `public/` vai ao ar. HTML, CSS e JavaScript são revalidados a cada visita; imagens ficam 7 dias em cache, então uma imagem trocada com o mesmo nome pode demorar a aparecer para quem já visitou.

O passo a passo para ligar um domínio próprio está no README.

## 12. Histórico

| Data | Marco |
|---|---|
| 07/11/2026 | Design e plano iniciais, como JhemisonTech |
| 12/11/2026 | Cinco serviços e seção "Sobre" com foto |
| 15/11/2026 | Animações ao rolar; os preços saem da página |
| 17/11/2026 | A marca vira NOVAA On; entra "Você se identifica?" |
| 18/11/2026 | O endereço antigo, `jhemisontech.web.app`, é apagado |
| 20/11/2026 | A marca vira NovJ Digital, em `novj.web.app` |
| 25/11/2026 | Visual "Noite e céu" |
| 26/11/2026 | Rolagem mais leve, sem Lenis |
| 28/12/2026 | Sete seções e visual "Editorial Linho Minimalista" (ainda não publicado nesta data) |

O design e o plano em `docs/2026-11-07-*` são registros da primeira versão: nome, contatos, seções e visual já mudaram.

## 13. Pontos de atenção

1. **Os prints dos protótipos ainda mostram a marca JTech.** O nome antigo da empresa aparece nas imagens da loja e da barbearia.
2. **Imagens ficam 7 dias em cache.** Ao trocar uma imagem, use um nome novo se a mudança precisar aparecer logo.
3. **GSAP e a fonte dos títulos dependem de serviços externos.** Se falharem, a página continua completa.
4. **O `<body>` tem o atributo `data-task="T003"`**, pedido na especificação para validação. Pode ser removido depois.
