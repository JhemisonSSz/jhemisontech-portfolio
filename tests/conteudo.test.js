// Testes do conteúdo da página: a marca NovJ Digital e as sete seções da página.
// O index.html traz tudo escrito direto no HTML (para o Google e para quem não roda JavaScript).
// Se alguém mudar os dados e esquecer de rodar "npm run gerar", o teste avisa.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { SERVICOS } from "../public/js/servicos.js";
import { PROJETOS } from "../public/js/projetos.js";
import { card, esc, injetar } from "../public/js/conteudo.js";

const INDEX = fileURLToPath(new URL("../public/index.html", import.meta.url));
const html = readFileSync(INDEX, "utf8").replace(/\r\n/g, "\n");
// Só o que o visitante lê: sem os dados para o Google, sem as tags e com os espaços normalizados
const corpo = html.split(/<body[^>]*>/)[1];
const texto = corpo.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const secao = (id) => {
  const m = html.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`));
  assert.ok(m, `falta a seção #${id}`);
  return m[0].replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
};

test("o index.html está em dia com os dados (rode 'npm run gerar' se este teste falhar)", () => {
  assert.equal(injetar(html), html);
});

test("marca NovJ Digital: nome, título da aba e rodapé, sem o nome antigo no texto", () => {
  assert.match(html, /<title>NovJ Digital[^<]*<\/title>/);
  assert.ok(html.includes('<span class="nome1">NovJ</span> <span class="nome2">Digital</span>'), "nome com espaço: NovJ Digital");
  // O aviso da transição saiu: "JhemisonTech" fica só nos dados para o Google (alternateName)
  assert.ok(!/jhemisontech/i.test(texto), "nome antigo no texto da página");
  assert.ok(!html.includes('class="transicao"'));
  assert.match(html, /<footer class="rodape">© 2026 NovJ Digital<\/footer>/);
  assert.ok(texto.includes("Seu negócio na vitrine da internet, sem complicação."));
});

test("marcador que falta ou que sobrou no index.html interrompe o gerador", () => {
  assert.throws(() => injetar(html.replace("<!-- gerar:passos -->", "")), /gerar:passos/);
  assert.throws(() => injetar(`${html}<!-- gerar:dores --><!-- /gerar:dores -->`), /gerar:dores/);
});

test("menu com as sete seções, na ordem da página", () => {
  const nav = html.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)[1];
  const links = [...nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(links, [
    ["#topo", "Início"], ["#projetos", "Projetos"], ["#servicos", "Serviços"], ["#como-funciona", "Como funciona"],
    ["#perguntas", "Perguntas"], ["#sobre", "Sobre"], ["#contato", "Contato"],
  ]);
});

test("sete seções na ordem: topo, projetos, serviços, como funciona, perguntas, sobre, contato", () => {
  const ids = [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ["topo", "projetos", "servicos", "como-funciona", "perguntas", "sobre", "contato"]);
});

test("serviços no celular: listas longas com botão 'Ver todos', escondido sem JavaScript", () => {
  const botoes = [...html.matchAll(/<button type="button" class="ver-todos" hidden>([^<]+)<\/button>/g)].map((m) => m[1]);
  assert.deepEqual(botoes, ["Ver todos os recursos (+5)", "Ver todos os recursos (+10)", "Ver todos os exemplos (+2)",
    "Ver todos os recursos (+2)", "Ver todos os recursos (+5)"]);
  const css = readFileSync(fileURLToPath(new URL("../public/css/estilo.css", import.meta.url)), "utf8");
  assert.match(css, /\.lista-curta \.inclui li:nth-child\(n\+6\)/, "esconde a partir do 6º item");
  assert.match(css, /\.ver-todos \{ display: none; \}/, "no computador o botão não aparece");
});

test("topo: título, para quem é, a dor principal em uma frase e os dois botões", () => {
  const t = secao("topo");
  assert.ok(t.includes("Seu negócio na vitrine da internet, sem complicação."));
  assert.ok(t.includes("para pequenos negócios e profissionais autônomos."));
  assert.ok(t.includes("se perdem entre o caderno e o WhatsApp"));
  assert.match(html, /<a id="zap-topo" class="btn" href="https:\/\/wa\.me\/5573988045634\?text=[^"]+"[^>]*>Falar pelo WhatsApp<\/a>/);
  assert.ok(html.includes('<a id="ver-projetos" class="btn-secundario" href="#projetos">Ver projetos</a>'));
});

test("projetos: o que está no ar e o que é protótipo aparece no card, sem falar em acesso ao painel", () => {
  const p = secao("projetos");
  assert.equal((html.match(/<article class="projeto"/g) || []).length, PROJETOS.length);
  assert.equal((html.match(/class="status status-no-ar">Sistema no ar</g) || []).length, 1);
  assert.equal((html.match(/class="status">Protótipo</g) || []).length, PROJETOS.length - 1);
  assert.equal((p.match(/Pedir algo parecido/g) || []).length, PROJETOS.length - 1);
  assert.equal((html.match(/class="ver-site"/g) || []).length, 1);
  assert.match(html, /class="ver-site"[^>]*>Acessar o Agendanov</);
  assert.equal((html.match(/class="zap-projeto"/g) || []).length, PROJETOS.length - 1);
  assert.ok(!/acesso ao painel|Abra e teste|funcionando de verdade/i.test(texto));
  assert.ok(!html.includes("pedir-painel"));
});

test("serviços: os cinco do documento, cada um com título, lista e o botão próprio", () => {
  assert.deepEqual(SERVICOS.map((s) => s.rotulo), ["Sites profissionais", "Lojas virtuais", "Sistemas sob medida", "Agendamento online", "Agentes de IA e automações"]);
  assert.deepEqual(SERVICOS.map((s) => s.cta), ["Falar sobre um site", "Falar sobre loja virtual", "Pedir sistema sob medida", "Conhecer agendamento online", "Falar sobre automação"]);
  const s = secao("servicos");
  for (const titulo of ["Sites para colocar seu negócio na internet", "Venda seus produtos pela internet", "Um sistema adaptado ao seu negócio",
    "Deixe o cliente marcar o horário sozinho", "Atenda melhor sem precisar responder tudo manualmente"]) {
    assert.ok(html.includes(`<h3>${titulo}</h3>`), titulo);
  }
  for (const cta of SERVICOS.map((x) => x.cta)) assert.ok(s.includes(cta), cta);
  assert.equal(SERVICOS[0].itens.length, 10);
  assert.ok(!SERVICOS[0].itens.includes("Preços"), "a página não mostra valores");
  assert.equal(SERVICOS[1].itens.length, 15);
  assert.deepEqual(SERVICOS[2].grupos.map((g) => g.nome), ["Barbearias e salões", "Academias", "Lanchonetes e restaurantes"]);
  assert.equal(SERVICOS[3].itens.length, 7);
  assert.equal(SERVICOS[4].itens.length, 10);
  assert.ok(s.includes("Público indicado"));
  assert.ok(s.includes("Os recursos disponíveis dependem da solução contratada e das integrações necessárias para o negócio."));
  assert.ok(s.includes("O atendimento automatizado não substitui necessariamente o atendimento humano em todas as situações."));
  assert.ok(s.includes("Quando for utilizada a API oficial do WhatsApp, podem existir custos relacionados às mensagens"));
  assert.ok(!html.includes("Mais procurado"), "sem selo promocional");
  assert.ok(!/>\s*Quero /.test(html), "botões com ação direta, sem 'Quero...'");
});

test("sem promessas que não dá para garantir, e sem preços na página", () => {
  assert.ok(!/vendas garantidas|primeiro lugar no Google|Pronto para aparecer no Google/i.test(texto));
  assert.ok(!/R\$/.test(html), "nenhum valor em reais aparece na página");
});

test("como funciona: etapas, contratação e o que fica combinado, na mesma seção", () => {
  const c = secao("como-funciona");
  assert.ok(c.includes("Sem complicação e sem você precisar entender de tecnologia"));
  for (const t of ["A gente conversa", "Você vê uma prévia", "Ajustamos juntos", "Seu negócio fica no ar",
    "Implantação", "Mensalidade", "À parte", "até duas pequenas alterações por mês", "sempre antes da execução",
    "Antes de começar, fica combinado", "regras de cancelamento", "Conversar sobre um projeto"]) assert.ok(c.includes(t), t);
});

test("sobre: quem está por trás da NovJ Digital, com foto e a frase de destaque", () => {
  const s = secao("sobre");
  assert.match(html, /img\/jhemison\.jpg/);
  assert.ok(s.includes("Quem está por trás da NovJ Digital?"));
  assert.ok(s.includes("Olá! Eu sou o Jhemison, desenvolvedor de sites e sistemas. Também crio automações e atendimentos com inteligência artificial para pequenos negócios."));
  assert.ok(!/especialista/i.test(s), "sem se apresentar como especialista");
  assert.ok(s.includes("sem intermediários e sem precisar explicar o seu problema várias vezes para pessoas diferentes"));
  assert.ok(s.includes("Tecnologia das grandes empresas, apresentada de um jeito simples para pequenos negócios."));
});

test("contato: WhatsApp em destaque, número escrito e orçamento sem compromisso", () => {
  const c = secao("contato");
  assert.ok(c.includes("(73) 98804-5634"));
  assert.match(c, /orçamento sem compromisso/i);
  assert.match(html, /<a id="zap-contato" class="btn btn-grande" href="https:\/\/wa\.me\/5573988045634\?text=[^"]+"/);
  assert.ok(c.includes("@novj.jhemison") && html.includes('href="https://instagram.com/novj.jhemison"'));
  assert.ok(c.includes("novj@outlook.com.br") && html.includes('href="mailto:novj@outlook.com.br"'));
  // No celular o botão do WhatsApp fica sempre à mão
  assert.match(html, /<a id="zap-flutuante" class="zap-flutuante" href="https:\/\/wa\.me\/5573988045634\?text=[^"]+"[^>]*aria-label="Falar pelo WhatsApp"/);
});

test("SEO: nome novo, endereço atual, descrição do tamanho certo e cidade só para o Google", () => {
  const descricao = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(descricao.length >= 120 && descricao.length <= 175, `tamanho ${descricao.length}`);
  for (const palavra of ["NovJ Digital", "sites profissionais", "lojas virtuais", "agendamento", "agentes de IA", "sem compromisso"]) {
    assert.ok(descricao.toLowerCase().includes(palavra.toLowerCase()), palavra);
  }
  assert.match(html, /<link rel="canonical" href="https:\/\/novj\.web\.app\/">/);
  assert.ok(!html.includes("jhemisontech.web.app"), "endereço antigo na página");
  // O deploy vai só para o site novj, no projeto novjdigital
  const firebase = JSON.parse(readFileSync(fileURLToPath(new URL("../firebase.json", import.meta.url)), "utf8"));
  assert.equal(firebase.hosting.site, "novj");
  assert.match(html, /<meta property="og:title" content="NovJ Digital[^"]*">/);
  assert.match(html, /"name":"NovJ Digital"/);
  assert.match(html, /"alternateName":"JhemisonTech"/);
  assert.match(html, /"addressLocality":"Itamaraju"/);
  assert.ok(!/Itamaraju|extremo sul/i.test(texto), "a cidade não aparece no texto da página");
});

test("links externos abrem em nova aba com rel=\"noopener noreferrer\"", () => {
  const externos = [...corpo.matchAll(/<a [^>]*href="https?:[^>]*>/g)].map((m) => m[0]);
  assert.ok(externos.length > 10);
  for (const a of externos) assert.ok(a.includes('target="_blank" rel="noopener noreferrer"'), a);
});

test("textos dos dados são escapados antes de ir para o HTML", () => {
  assert.equal(esc(`<img src=x onerror="a('&')">`), "&lt;img src=x onerror=&quot;a(&#39;&amp;&#39;)&quot;&gt;");
  const malicioso = '"><script>alert(1)</script>';
  const p = card({ id: malicioso, titulo: malicioso, rotulo: malicioso, nome: malicioso, frase: malicioso, etiquetas: [malicioso],
    convite: malicioso, mensagem: malicioso, url: malicioso, prints: { pc: malicioso, cel: malicioso }, painel: [malicioso, malicioso] });
  assert.ok(!p.includes("<script"));
});

test("acessibilidade: um h1, um h2 por seção e imagens com descrição", () => {
  assert.equal((html.match(/<h1/g) || []).length, 1);
  for (const [bloco] of html.matchAll(/<section id="(?!topo)[\s\S]*?<\/section>/g)) assert.equal((bloco.match(/<h2/g) || []).length, 1);
  for (const [img] of html.slice(html.indexOf("<main>"), html.indexOf("</main>")).matchAll(/<img[^>]*>/g)) assert.match(img, /alt="[^"]+"/);
});
