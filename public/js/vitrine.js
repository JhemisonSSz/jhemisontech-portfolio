// vitrine.js — Os dois enfeites da página: o site se montando no topo (a "obra") e a linha do "Como funciona".
// Com "reduzir movimento" nada roda: a página fica completa e parada, com o site do topo já "No ar".
// O GSAP vem de fora (cdnjs): se ele falhar, só a entrada do topo e a linha deixam de se mexer.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ---- Obra: o mesmo processo para quatro tipos de negócio, uma vez cada; depois fica parado no "No ar" ----
  // Na barra da janela vai só a descrição do exemplo, sem endereço: nenhum domínio inventado pode ser confundido com um real.
  const NEGOCIOS = [
    { nome: 'Restaurante Modelo', botao: 'Ver cardápio', exemplo: 'Exemplo de site para restaurante', tema: '#9c4c2f', claro: '#f5e8e0' },
    { nome: 'Loja Modelo', botao: 'Comprar agora', exemplo: 'Exemplo de loja virtual', tema: '#6b5a2e', claro: '#f1ecdc' },
    { nome: 'Academia Modelo', botao: 'Fazer matrícula', exemplo: 'Exemplo de site para academia', tema: '#1c1f1d', claro: '#e8e6df' },
    { nome: 'Clínica Modelo', botao: 'Agendar consulta', exemplo: 'Exemplo de site para clínica', tema: '#3b594b', claro: '#e9ece4' },
  ];
  const obra = document.querySelector('.obra');
  if (obra && 'IntersectionObserver' in window) {
    const q = s => obra.querySelector(s);
    const trocarNegocio = n => {
      obra.style.setProperty('--tema', n.tema); obra.style.setProperty('--tema-claro', n.claro);
      q('.b-tit').textContent = n.nome; q('.b-btn').textContent = n.botao; q('.endereco').textContent = n.exemplo;
    };
    // Cada passo: o que fazer e quanto esperar até o próximo (ms)
    const passos = NEGOCIOS.flatMap(n => [
      [() => { obra.dataset.fase = 'rascunho'; }, 550],
      [() => trocarNegocio(n), 1450],                     // só troca depois que o site antigo virou rascunho
      [() => { obra.dataset.fase = 'montando'; }, 1600],
      [() => { obra.dataset.fase = 'no-ar'; }, 3400],
    ]);
    let i = 0, timer = null;
    const proximo = () => {
      if (i >= passos.length) { observador.disconnect(); return; }
      const [fazer, espera] = passos[i++];
      fazer();
      timer = setTimeout(proximo, espera);
    };
    // Só roda enquanto está na tela
    const observador = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = setTimeout(proximo, 1500);
    });
    observador.observe(obra);
  }

  if (!window.gsap) return;

  // ---- Entrada do topo ----
  const topo = document.querySelector('.topo-novo');
  if (topo) {
    topo.classList.add('com-gsap');
    gsap.from('.topo-texto > *, .obra', { y: 12, opacity: 0, duration: .6, stagger: .07, ease: 'power2.out', clearProps: 'transform,opacity' });
  }

  // ---- Como funciona: a linha entre os números se desenha conforme a rolagem ----
  const lista = document.querySelector('.passos');
  if (lista && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const linha = document.createElement('li');
    linha.className = 'linha-passos';
    linha.setAttribute('aria-hidden', 'true');
    linha.innerHTML = '<i></i>';
    lista.prepend(linha);
    gsap.fromTo(linha.firstChild, { '--progresso': 0 }, { '--progresso': 1, ease: 'none',
      scrollTrigger: { trigger: lista, start: 'top 75%', end: 'bottom 55%', scrub: true } });
  }
})();
