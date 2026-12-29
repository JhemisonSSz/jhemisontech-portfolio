// vitrine.js — Os dois enfeites da página: o site se montando no topo (a "obra") e a linha do "Como funciona".
// Com "reduzir movimento" nada anda sozinho: o site do topo fica "No ar" e as etapas só trocam no clique.
// O GSAP vem de fora (cdnjs): se ele falhar, só a entrada do topo e a linha deixam de se mexer.
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Obra: o mesmo processo para quatro tipos de negócio, uma vez cada; depois fica parado no "No ar" ----
  // Sem endereço de site: nenhum domínio inventado pode ser confundido com um real.
  const NEGOCIOS = [
    { nome: 'Restaurante Modelo', botao: 'Ver cardápio', cartoes: ['Cardápio', 'Horários', 'WhatsApp'], tema: '#9c4c2f', claro: '#f5e8e0' },
    { nome: 'Loja Modelo', botao: 'Comprar agora', cartoes: ['Produtos', 'Entrega', 'WhatsApp'], tema: '#6b5a2e', claro: '#f1ecdc' },
    { nome: 'Academia Modelo', botao: 'Fazer matrícula', cartoes: ['Aulas', 'Horários', 'WhatsApp'], tema: '#1c1f1d', claro: '#e8e6df' },
    { nome: 'Clínica Modelo', botao: 'Agendar consulta', cartoes: ['Serviços', 'Horários', 'WhatsApp'], tema: '#3b594b', claro: '#e9ece4' },
  ];
  // O que aparece na barra da janela em cada etapa
  const ROTULOS = { rascunho: 'etapa 1 · briefing', montando: 'etapa 2 · estrutura', 'no-ar': 'etapa 3 · publicado' };
  const LEITURA_MS = 6000; // depois de um clique, tempo parado antes de seguir sozinho

  const obra = document.querySelector('.obra');
  if (obra) {
    const q = s => obra.querySelector(s);
    const cartoes = [...obra.querySelectorAll('.b-card em')];
    // As etapas viram botões aqui: sem JavaScript, o clique não faria nada
    const botoes = [...obra.querySelectorAll('[data-etapa]')].map(li => {
      const b = document.createElement('button');
      b.type = 'button';
      b.append(...li.childNodes);
      b.addEventListener('click', () => escolher(li.dataset.etapa));
      li.append(b);
      return [li.dataset.etapa, b];
    });
    const irPara = fase => {
      obra.dataset.fase = fase;
      q('.etapa-rotulo').textContent = ROTULOS[fase];
      for (const [etapa, b] of botoes) b.setAttribute('aria-pressed', String(etapa === fase));
    };
    const trocarNegocio = n => {
      obra.style.setProperty('--tema', n.tema); obra.style.setProperty('--tema-claro', n.claro);
      q('.b-tit').textContent = n.nome; q('.b-btn').textContent = n.botao;
      cartoes.forEach((c, i) => { c.textContent = n.cartoes[i]; });
    };
    // Cada passo: o que fazer e quanto esperar até o próximo (ms)
    const passos = NEGOCIOS.flatMap(n => [
      [() => irPara('rascunho'), 550],
      [() => trocarNegocio(n), 1450],                     // só troca depois que o site antigo virou rascunho
      [() => irPara('montando'), 1600],
      [() => irPara('no-ar'), 3400],
    ]);
    const POR_NEGOCIO = passos.length / NEGOCIOS.length;
    let i = 0, timer = null;
    const proximo = () => {
      if (i >= passos.length) return;
      const [fazer, espera] = passos[i++];
      fazer();
      timer = setTimeout(proximo, espera);
    };
    // Clique: mostra a etapa do negócio que está na tela e, depois de um tempo, segue dali
    function escolher(fase) {
      clearTimeout(timer);
      irPara(fase);
      if (calmo) return;
      if (i > 0) i = Math.floor((i - 1) / POR_NEGOCIO) * POR_NEGOCIO + { rascunho: 1, montando: 3, 'no-ar': 4 }[fase];
      timer = setTimeout(proximo, LEITURA_MS);
    }
    irPara('no-ar');
    // Só roda enquanto está na tela
    if (!calmo && 'IntersectionObserver' in window) {
      new IntersectionObserver(avisos => {
        clearTimeout(timer);
        if (avisos.at(-1).isIntersecting) timer = setTimeout(proximo, 1500);
      }).observe(obra);
    }
  }

  if (calmo) return;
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
