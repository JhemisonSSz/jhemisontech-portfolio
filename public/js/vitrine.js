// Visual "Noite e céu": sem GSAP ou com "reduzir movimento", a página fica completa e parada
// Entrada do topo + um site se montando sozinho, trocando de negócio a cada volta
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Sem animação, a janela fica parada no estado final: site pronto e "Site no ar"
  if (calmo || !window.gsap) return;
  document.querySelector('.topo-novo')?.classList.add('com-gsap');

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.topo-novo h1', { y: 40, opacity: 0, duration: .8 })
    .from('.topo-novo .para-quem, .topo-novo .sub, .topo-novo .btn, .topo-novo .btn-secundario', { y: 18, opacity: 0, duration: .5, stagger: .08 }, '-=.45')
    .from('.numeros-topo li', { y: 16, opacity: 0, duration: .5, stagger: .08 }, '-=.3')
    .from('.etapas li', { y: 10, opacity: 0, duration: .4, stagger: .08 }, .3)
    .from('.janela', { y: 50, opacity: 0, duration: .9 }, .25);

  document.querySelectorAll('[data-contar]').forEach(el => {
    const alvo = Number(el.dataset.contar), obj = { v: alvo === 0 ? 9 : 0 };
    gsap.to(obj, { v: alvo, duration: 1.4, delay: .6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.v); } });
  });

  // Negócios de exemplo: cada volta mostra o mesmo processo para um tipo de negócio diferente
  const NEGOCIOS = [
    { nome: 'Clínica Serena', botao: 'Agendar consulta', site: 'clinicaserena.com.br', tema: '#0e7490', claro: '#e6f4f7' },
    { nome: 'Espetaria do Zé', botao: 'Ver cardápio', site: 'espetariadoze.com.br', tema: '#b45309', claro: '#fdf3e7' },
    { nome: 'Studio Bella', botao: 'Comprar agora', site: 'studiobella.com.br', tema: '#be185d', claro: '#fdeef5' },
    { nome: 'Academia Volt', botao: 'Fazer matrícula', site: 'academiavolt.com.br', tema: '#1d4ed8', claro: '#eaf0fe' },
  ];
  const obra = document.querySelector('.obra');
  const q = s => obra.querySelector(s);
  let volta = 0, timer = null, visivel = true;
  const passos = [
    [() => { obra.dataset.fase = 'rascunho'; const n = NEGOCIOS[volta++ % NEGOCIOS.length];
      // troca o negócio só depois que o site antigo virou rascunho (evita ver o nome mudando)
      setTimeout(() => {
      obra.style.setProperty('--tema', n.tema); obra.style.setProperty('--tema-claro', n.claro);
      q('.b-tit').textContent = n.nome; q('.b-btn').textContent = n.botao; q('.endereco').textContent = n.site; }, 550); }, 2000],
    [() => { obra.dataset.fase = 'montando'; }, 1400],
    [() => { obra.dataset.fase = 'no-ar'; }, 3000],
  ];
  let i = 0;
  const proximo = () => { if (!visivel) return; const [fazer, espera] = passos[i]; fazer(); i = (i + 1) % passos.length; timer = setTimeout(proximo, espera); };
  // Só roda enquanto está na tela
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; clearTimeout(timer); if (visivel) timer = setTimeout(proximo, 900); }).observe(obra);
})();

// Detalhes extras com GSAP + ScrollTrigger + Lenis
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const computador = matchMedia('(pointer: fine) and (min-width: 1024px)').matches;

  // Rolagem suave no computador
  if (computador && window.Lenis) {
    const lenis = new Lenis({ duration: 1.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // ---- Projetos andando de lado (computador) ----
  const secao = document.querySelector('#projetos');
  const lista = document.querySelector('#lista-projetos');
  const cards = [...lista.querySelectorAll('.projeto')];
  if (computador && cards.length > 1) {
    lista.classList.add('trilho');
    cards.forEach(c => c.classList.add('visivel'));
    const rodape = document.createElement('div');
    rodape.className = 'trilho-rodape';
    rodape.setAttribute('aria-hidden', 'true');
    rodape.innerHTML = `<span class="trilho-contador"><b>01</b> / ${String(cards.length).padStart(2, '0')}</span>` +
      '<span class="trilho-barra"><i></i></span><span class="trilho-dica">Role para ver os projetos →</span>';
    lista.before(rodape);
    const numero = rodape.querySelector('b');
    const barra = rodape.querySelector('.trilho-barra i');
    // Quanto o trilho precisa andar para o último card encostar na margem direita do conteúdo
    const distancia = () => Math.max(0, lista.scrollWidth - lista.parentElement.clientWidth + 32);
    const anda = gsap.to(lista, { x: () => -distancia(), ease: 'none',
      scrollTrigger: { trigger: secao, start: 'top top', end: () => '+=' + distancia(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: s => {
          barra.style.transform = `scaleX(${s.progress})`;
          const atual = Math.min(cards.length - 1, Math.round(s.progress * (cards.length - 1)));
          numero.textContent = String(atual + 1).padStart(2, '0');
          cards.forEach((c, i) => c.classList.toggle('em-foco', i === atual));
        } } });
    cards[0].classList.add('em-foco');
    // O print dentro de cada card anda um pouco ao contrário (dá profundidade)
    cards.forEach(c => gsap.fromTo(c.querySelector('.print img'), { xPercent: -5 }, { xPercent: 5, ease: 'none',
      scrollTrigger: { trigger: c, containerAnimation: anda, start: 'left right', end: 'right left', scrub: true } }));
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  // Luz que segue o mouse nos cards
  if (computador) cards.forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  // ---- Títulos das seções entram palavra por palavra ----
  document.querySelectorAll('.secao > h2').forEach(h => {
    const texto = h.textContent.trim();
    h.setAttribute('aria-label', texto);
    h.innerHTML = texto.split(/\s+/).map(p => `<span class="palavra" aria-hidden="true"><span>${p}</span></span>`).join(' ');
    gsap.from(h.querySelectorAll('.palavra > span'), { yPercent: 110, duration: .7, stagger: .06, ease: 'power3.out',
      scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  // ---- Como funciona: a linha entre os números se desenha conforme a rolagem ----
  const passos = document.querySelector('.passos');
  if (passos) {
    const linha = document.createElement('span');
    linha.className = 'linha-passos';
    linha.setAttribute('aria-hidden', 'true');
    linha.innerHTML = '<i></i>';
    passos.prepend(linha);
    gsap.fromTo(linha.firstChild, { '--progresso': 0 }, { '--progresso': 1, ease: 'none',
      scrollTrigger: { trigger: passos, start: 'top 75%', end: 'bottom 55%', scrub: true } });
  }

  // ---- Botões principais "magnéticos": puxam um pouco na direção do mouse ----
  if (computador) document.querySelectorAll('.contato .btn, .contato .btn-grande, .secao-cta .btn, .topo .btn').forEach(b => {
    const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3.out' });
    const y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3.out' });
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * .25);
      y((e.clientY - r.top - r.height / 2) * .3);
    });
    b.addEventListener('pointerleave', () => { x(0); y(0); });
  });
})();
