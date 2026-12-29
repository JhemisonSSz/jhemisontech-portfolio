// carrossel.js — Põe os projetos lado a lado, girando devagar e sem parar, como uma roda.
// A lista é repetida uma vez: quando a primeira volta termina, a posição recua uma volta inteira e, como o desenho é
// o mesmo, a emenda não aparece. A rolagem é a do navegador: dá para arrastar com o dedo para os dois lados.
// Para enquanto a pessoa lê: mouse em cima, dedo na lista, foco do teclado, print ampliado, fora da tela ou outra aba.
// Com "reduzir movimento" no aparelho, não gira sozinho: fica lado a lado, para arrastar com o dedo ou pela barra.
// Sem JavaScript, os projetos ficam em grade, todos à mostra.
const VELOCIDADE = 60;     // pixels por segundo (60 = 1 pixel por quadro na maioria das telas, o mais liso)
const ESPERA_MS = 400;     // depois de um arrasto, espera a rolagem da pessoa terminar

const calmo = window.matchMedia("(prefers-reduced-motion: reduce)");

function iniciar(lista) {
  const cards = [...lista.querySelectorAll(".projeto")];
  if (cards.length < 3) return;
  const zoom = document.querySelector("#zoom");
  let naTela = false, mouse = false, dedo = false;
  let pos = 0, velocidade = 0, antes = 0, esperarAte = 0, quadro = null;

  // A segunda volta é só para os olhos: fica fora do teclado e do leitor de tela. Os cliques nela funcionam.
  const copias = cards.map((card) => {
    const copia = card.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    copia.querySelectorAll("a, button, [tabindex]").forEach((el) => { el.tabIndex = -1; });
    return copia;
  });
  lista.append(...copias);
  lista.classList.add("carrossel");

  // Mantém a posição entre 1 e uma volta + 1, para sempre haver projeto dos dois lados
  const volta = () => copias[0].offsetLeft - cards[0].offsetLeft;
  function dentroDaVolta(x) {
    const v = volta();
    return x < 1 ? x + v : x >= v + 1 ? x - v : x;
  }

  const lendo = () => mouse || dedo || zoom?.open || lista.querySelector(":focus-visible") !== null;
  function girar(agora) {
    const dt = Math.min((agora - antes) / 1000, 0.05);
    antes = agora;
    if (dedo || agora < esperarAte) velocidade = 0;
    else velocidade += ((lendo() ? 0 : VELOCIDADE) - velocidade) * Math.min(1, dt * 8); // freia e arranca de leve
    if (velocidade > 0.5) {
      pos = dentroDaVolta(pos + velocidade * dt);
      lista.scrollLeft = pos;
    }
    quadro = requestAnimationFrame(girar);
  }
  function ligar() {
    cancelAnimationFrame(quadro);
    velocidade = 0;
    antes = performance.now();
    if (naTela && !document.hidden && !calmo.matches) quadro = requestAnimationFrame(girar);
  }

  // Rolagem feita pela pessoa (dedo, touchpad ou teclado): o giro continua de onde ela deixou
  lista.addEventListener("scroll", () => {
    if (Math.abs(lista.scrollLeft - pos) < 2) return;
    pos = dentroDaVolta(lista.scrollLeft);
    if (Math.abs(lista.scrollLeft - pos) > 2) lista.scrollLeft = pos;
    esperarAte = performance.now() + ESPERA_MS;
  }, { passive: true });

  lista.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") mouse = true; });
  lista.addEventListener("pointerleave", () => { mouse = false; });
  // Eventos de toque, e não de ponteiro: o "pointercancel" chega assim que a lista rola, com o dedo ainda nela
  for (const tipo of ["touchstart", "touchend", "touchcancel"]) {
    lista.addEventListener(tipo, (e) => { dedo = e.touches.length > 0 && tipo !== "touchcancel"; }, { passive: true });
  }
  document.addEventListener("visibilitychange", ligar);
  calmo.addEventListener("change", ligar);
  new IntersectionObserver((avisos) => {
    naTela = avisos.at(-1).isIntersecting; // o último aviso é o que vale, se chegarem vários juntos
    // Com a seção à vista, carrega todos os prints: nenhum card entra vazio
    if (naTela) lista.querySelectorAll("img[loading]").forEach((img) => { img.loading = "eager"; });
    ligar();
  }, { threshold: 0.1 }).observe(lista);
}

const lista = document.querySelector("#lista-projetos");
if (lista && "IntersectionObserver" in window) iniciar(lista);
