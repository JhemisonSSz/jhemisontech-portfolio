// carrossel.js — Põe os projetos lado a lado e passa de um para o outro sozinho.
// A rolagem é a do navegador: dá para arrastar com o dedo ou rolar para o lado. Os traços embaixo mostram a posição
// e levam a um projeto quando clicados.
// Espera enquanto a pessoa lê: mouse em cima, dedo na lista, foco do teclado, print ampliado, fora da tela ou outra aba.
// Sem JavaScript, ou com "reduzir movimento", os projetos ficam em grade, todos à mostra.
const TEMPO_MS = 6000;

function iniciar(lista) {
  const cards = [...lista.querySelectorAll(".projeto")];
  if (cards.length < 2) return;
  const zoom = document.querySelector("#zoom");
  let naTela = false, mouse = false, dedo = false, timer = null;

  lista.classList.add("carrossel");
  const marcas = document.createElement("div");
  marcas.className = "carrossel-marcas";
  const tracos = cards.map((card, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Ver projeto ${i + 1} de ${cards.length}: ${card.querySelector("h3").textContent}`);
    b.addEventListener("click", () => { irPara(i * passo()); agendar(); });
    marcas.append(b);
    return b;
  });
  lista.after(marcas);

  // ---- Posição ----
  const passo = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const fim = () => lista.scrollWidth - lista.clientWidth;
  const noFim = () => lista.scrollLeft >= fim() - 4;
  const irPara = (left) => lista.scrollTo({ left: Math.min(left, fim()), behavior: "smooth" });
  const avancar = () => irPara(noFim() ? 0 : (Math.round(lista.scrollLeft / passo()) + 1) * passo());
  function marcar() {
    const visiveis = Math.max(1, Math.floor((lista.clientWidth + 40) / passo()));
    const primeiro = noFim() ? cards.length - visiveis : Math.round(lista.scrollLeft / passo());
    tracos.forEach((b, i) => b.classList.toggle("ativa", i >= primeiro && i < primeiro + visiveis));
  }

  // ---- Tempo ----
  const livre = () => naTela && !document.hidden && !zoom?.open && !lista.matches(":focus-within") && !mouse && !dedo;
  function agendar() {
    clearTimeout(timer);
    if (livre()) timer = setTimeout(() => { if (livre()) avancar(); agendar(); }, TEMPO_MS);
  }

  lista.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { mouse = true; agendar(); } });
  lista.addEventListener("pointerleave", () => { mouse = false; agendar(); });
  // Eventos de toque, e não de ponteiro: o "pointercancel" chega assim que a lista rola, com o dedo ainda nela
  for (const tipo of ["touchstart", "touchend", "touchcancel"]) {
    lista.addEventListener(tipo, (e) => { dedo = e.targetTouches.length > 0; agendar(); }, { passive: true });
  }
  lista.addEventListener("focusin", agendar);
  lista.addEventListener("focusout", () => setTimeout(agendar));
  lista.addEventListener("scroll", marcar, { passive: true });
  document.addEventListener("visibilitychange", agendar);
  zoom?.addEventListener("close", agendar);
  new ResizeObserver(marcar).observe(lista);
  new IntersectionObserver(([e]) => { naTela = e.isIntersecting; agendar(); }, { threshold: 0.4 }).observe(lista);
}

const lista = document.querySelector("#lista-projetos");
const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (lista && !calmo && "IntersectionObserver" in window && "ResizeObserver" in window) iniciar(lista);
