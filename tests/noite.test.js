// Visual "Noite e céu": topo com o site se montando, números verdadeiros e projetos em trilho no computador
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PROJETOS } from "../public/js/projetos.js";

const url = c => new URL(`../public/${c}`, import.meta.url);
const ler = c => readFileSync(url(c), "utf8");
const html = ler("index.html");

test("topo: texto à esquerda e o site se montando à direita (sem print)", () => {
  assert.match(html, /<section id="topo" class="topo topo-novo">/);
  assert.match(html, /<div class="obra" data-fase="no-ar" aria-hidden="true">/);
  const topo = html.slice(html.indexOf('id="topo"'), html.indexOf('id="dores"'));
  assert.ok(!/<img/.test(topo));
  assert.ok(topo.includes("<!-- gerar:topo-cta -->"), "o gerador continua mandando nos botões do topo");
});

test("número de projetos no topo é o número de projetos de verdade", () => {
  assert.match(html, new RegExp(`data-contar="${PROJETOS.length}">${PROJETOS.length}</strong><span>projetos funcionando`));
});

test("estilos e scripts ligados, com versões fixas", () => {
  assert.match(html, /<link rel="stylesheet" href="css\/noite\.css">/);
  assert.match(html, /gsap\/3\.12\.5\/gsap\.min\.js/);
  assert.match(html, /gsap\/3\.12\.5\/ScrollTrigger\.min\.js/);
  // Rolagem nativa: a suave (Lenis) travava a roda do mouse no topo; faixas sem a sombra gigante
  assert.ok(!/lenis/i.test(html));
  assert.ok(!/100vmax var\(--cor-faixa\)/.test(ler("css/noite.css")));
  assert.match(html, /<script src="js\/vitrine\.js" defer><\/script>/);
  assert.ok(existsSync(url("css/noite.css")));
});

test("movimento: desliga com 'reduzir movimento' e não anima duas vezes o topo", () => {
  const js = ler("js/vitrine.js");
  assert.equal(js.split("prefers-reduced-motion: reduce").length - 1, 2);
  assert.match(js, /classList\.add\('com-gsap'\)/);
  assert.match(ler("css/noite.css"), /\.topo-novo\.com-gsap > \*\s*\{ animation: none; \}/);
});

test("celular: os botões do menu ficam legíveis sobre o azul-noite", () => {
  assert.match(ler("css/noite.css"), /\.cabecalho nav a \{ background: rgba\(255, 255, 255, \.08\); border-color: rgba\(255, 255, 255, \.18\); \}/);
});
