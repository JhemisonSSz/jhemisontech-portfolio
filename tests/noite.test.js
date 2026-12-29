// Visual "Editorial Linho Minimalista": paleta, topo com o site se montando, grade de projetos e animações leves
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";

const url = c => new URL(`../public/${c}`, import.meta.url);
const ler = c => readFileSync(url(c), "utf8");
const html = ler("index.html");
const estilo = ler("css/estilo.css");
const noite = ler("css/noite.css");
const vitrine = ler("js/vitrine.js");

// Contraste entre duas cores, pela conta do WCAG
const luz = cor => {
  const [r, g, b] = cor.match(/\w\w/g).map(h => parseInt(h, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
};
const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const token = nome => estilo.match(new RegExp(`--${nome}: (#[0-9a-f]{6});`))[1];

test("paleta: as cores do Linho estão nos tokens e o azul-noite saiu", () => {
  assert.deepEqual(["fundo", "superficie", "borda", "texto", "ancora", "texto-suave", "acento", "acento-apoio"].map(token),
    ["#f4f1ea", "#faf8f4", "#e3ddd2", "#1c1f1d", "#1c1f1d", "#5a625e", "#b85d3b", "#3b594b"]);
  assert.ok(!/#0b1524|#7cc4ff|#2f8fe6|#0b5cad|--azul/i.test(estilo + noite + html));
  assert.ok(!/box-shadow/.test(estilo + noite), "sem sombras");
});

test("contraste: textos e botões passam no nível AA (4,5:1)", () => {
  for (const [frente, fundo] of [[token("texto"), token("fundo")], [token("texto-suave"), token("fundo")], [token("texto-suave"), token("superficie")],
    [token("acento-apoio"), token("fundo")], ["#ffffff", token("acento-botao")], ["#ffffff", token("acento-forte")], ["#ffffff", token("acento-apoio")], ["#c9c5bb", token("ancora")]]) {
    assert.ok(contraste(frente, fundo) >= 4.5, `${frente} sobre ${fundo}: ${contraste(frente, fundo).toFixed(2)}`);
  }
  assert.ok(contraste(token("borda-forte"), token("fundo")) >= 3, "contorno dos botões");
});

test("topo: texto à esquerda e o site se montando à direita (sem print e sem números)", () => {
  assert.match(html, /<section id="topo" class="topo topo-novo">/);
  assert.match(html, /<div class="obra" data-fase="no-ar">/);
  const topo = html.slice(html.indexOf('id="topo"'), html.indexOf('id="projetos"'));
  assert.ok(!/<img/.test(topo));
  assert.ok(!html.includes("data-contar"));
  assert.ok(topo.includes("<!-- gerar:topo-cta -->"), "o gerador continua mandando nos botões do topo");
});

test("projetos: grade de duas colunas no computador e, abaixo de 900 px, cards lado a lado que encaixam ao deslizar", () => {
  assert.match(estilo, /\.projetos \{ display: grid;[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  const celular = estilo.match(/@media \(max-width: 899\.98px\) \{[\s\S]*?\n\}/)[0];
  assert.match(celular, /display: flex;[^}]*overflow-x: auto; scroll-snap-type: x mandatory/);
  assert.match(celular, /\.projeto \{ flex: 0 0 min\(86%, 420px\); scroll-snap-align: start; \}/);
  assert.ok(!existsSync(url("js/carrossel.js")), "a rolagem é a do navegador, sem JavaScript");
});

test("botão flutuante do WhatsApp: só em telas pequenas", () => {
  assert.match(estilo, /^\.zap-flutuante \{ display: none; \}/m);
  assert.match(estilo, /@media \(max-width: 600px\) \{\s*\.zap-flutuante \{ position: fixed/);
});

test("estilos e scripts ligados, com versões fixas", () => {
  assert.ok(html.indexOf("css/estilo.css") < html.indexOf("css/noite.css"), "o noite.css vem depois");
  assert.match(html, /gsap\/3\.12\.5\/gsap\.min\.js/);
  assert.match(html, /gsap\/3\.12\.5\/ScrollTrigger\.min\.js/);
  // Rolagem nativa: a suave (Lenis) travava a roda do mouse no topo
  assert.ok(!/lenis/i.test(html));
  assert.match(html, /<script src="js\/vitrine\.js" defer><\/script>/);
  assert.ok(existsSync(url("css/noite.css")));
});

test("animações: sem efeitos de vitrine, desligam com 'reduzir movimento' e o topo não anima duas vezes", () => {
  assert.ok(!/pointermove|quickTo|data-contar|palavra|--mx/.test(vitrine));
  assert.match(vitrine, /if \(calmo\) return;\s*if \(!window\.gsap\) return;/);
  assert.match(vitrine, /if \(!window\.gsap\) return;/);
  assert.match(vitrine, /classList\.add\('com-gsap'\)/);
  assert.match(noite, /\.topo-novo\.com-gsap > \*\s*\{ animation: none; \}/);
});

test("obra: o rótulo acompanha a etapa, os cartões têm nome e não há endereço inventado", () => {
  for (const r of ["etapa 1 · briefing", "etapa 2 · estrutura", "etapa 3 · publicado"]) assert.ok(vitrine.includes(`'${r}'`), r);
  assert.match(html, /class="etapa-rotulo">etapa 3 · publicado</);
  const cartoes = [...vitrine.matchAll(/cartoes: \[([^\]]+)\]/g)].map(m => m[1].split(",").length);
  assert.deepEqual(cartoes, [3, 3, 3, 3]);
  assert.deepEqual([...html.matchAll(/b-card"><em>([^<]+)</g)].map(m => m[1]), ["Serviços", "Horários", "WhatsApp"]);
  assert.ok(!/\.exemplo|\.com/.test(vitrine));
});

test("obra: etapas clicáveis; com 'reduzir movimento' trocam só no clique", () => {
  assert.match(vitrine, /createElement\('button'\)[\s\S]*aria-pressed/);
  assert.match(vitrine, /if \(!calmo && 'IntersectionObserver' in window\)/);
  assert.match(html, /<div class="janela" aria-hidden="true">/, "o desenho fica fora do leitor de tela; as etapas, não");
});

test("logo leve: SVG de até 4 KB, no cabeçalho e no favicon", () => {
  assert.ok(statSync(url("img/icone-novj.svg")).size <= 4 * 1024);
  assert.equal(html.match(/(?:src|href)="img\/icone-novj\.svg"/g).length, 2);
});

test("prévia do link: a imagem existe, tem 1200 x 630 e é leve", () => {
  const caminho = html.match(/<meta property="og:image" content="https:\/\/novj\.web\.app\/([^"]+)">/)[1];
  const jpg = readFileSync(url(caminho));
  assert.ok(jpg.length <= 300 * 1024);
  // Percorre os blocos do JPEG até o que guarda altura e largura (SOF)
  let i = 2;
  while (!(jpg[i + 1] >= 0xc0 && jpg[i + 1] <= 0xc2)) i += 2 + jpg.readUInt16BE(i + 2);
  assert.deepEqual([jpg.readUInt16BE(i + 7), jpg.readUInt16BE(i + 5)], [1200, 630]);
});
