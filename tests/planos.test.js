// Testes dos dados de contratação, "Como funciona", confiança e perguntas (public/js/planos.js)
// e de como as perguntas aparecem no index.html (acordeão: clica e abre a resposta).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { CONTRATACAO, PASSOS, PERGUNTAS, CONFIANCA } from "../public/js/planos.js";

const ler = (c) => readFileSync(fileURLToPath(new URL(c, import.meta.url)), "utf8").replace(/\r\n/g, "\n");
const html = ler("../public/index.html");
const css = ler("../public/css/estilo.css");

test("contratação: implantação, mensalidade e o que é à parte", () => {
  assert.deepEqual(CONTRATACAO.blocos.map((b) => b.titulo), ["Implantação", "Mensalidade", "À parte"]);
  // A página não diz que hospedagem e domínio estão na mensalidade
  assert.ok(!/hospedagem/i.test(html), "hospedagem citada na página");
  assert.ok(!/domínio/i.test(CONTRATACAO.blocos[1].texto));
  assert.ok(!PERGUNTAS.some((q) => /domínio.*mensalidade|mensalidade.*domínio/i.test(q.pergunta + q.resposta)));
  assert.ok(!/R\$/.test(JSON.stringify(CONTRATACAO)));
});

test("confiança: quatro pontos objetivos", () => {
  assert.equal(CONFIANCA.itens.length, 4);
});

test("como funciona: quatro etapas em ordem", () => {
  assert.deepEqual(PASSOS.map((p) => p.titulo), ["A gente conversa", "Você vê uma prévia", "Ajustamos juntos", "Seu negócio fica no ar"]);
});

test("perguntas frequentes: as cinco essenciais, na ordem", () => {
  assert.deepEqual(PERGUNTAS.map((q) => q.pergunta), [
    "Quanto tempo leva para ficar pronto?",
    "O que a mensalidade inclui?",
    "Posso usar um domínio que já tenho?",
    "O atendimento é online ou presencial?",
    "Posso cancelar quando quiser?",
  ]);
  for (const q of PERGUNTAS) assert.ok(q.resposta.length > 40, q.pergunta);
});

test("perguntas em acordeão: cinco blocos que abrem e fecham, com + que vira −", () => {
  assert.equal((html.match(/<details class="pergunta">/g) || []).length, 5);
  assert.match(css, /\.pergunta summary::after\s*\{[^}]*content:\s*"\+"/);
  assert.match(css, /\.pergunta\[open\] summary::after\s*\{[^}]*content:\s*"−"/);
  // área de toque boa no celular
  assert.match(css, /\.pergunta summary\s*\{[^}]*min-height:\s*48px/);
});
