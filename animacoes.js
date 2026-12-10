(function () {
  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bibliotecasCarregadas = window.gsap && window.ScrollTrigger;

  if (reduzMovimento || !bibliotecasCarregadas) return;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('animacoes-scroll');


  function criarPalavra(texto) {
    var palavra = document.createElement('span');
    var interna = document.createElement('span');

    palavra.className = 'palavra';
    palavra.setAttribute('aria-hidden', 'true');
    interna.className = 'palavra-interna';
    interna.textContent = texto;
    palavra.appendChild(interna);

    return palavra;
  }

  function trocarTextoPorPalavras(noDeTexto) {
    var pedacos = noDeTexto.textContent.split(/(\s+)/);
    var fragmento = document.createDocumentFragment();

    pedacos.forEach(function (pedaco) {
      if (!pedaco) return;

      var ehEspaco = /^\s+$/.test(pedaco);
      fragmento.appendChild(ehEspaco ? document.createTextNode(pedaco) : criarPalavra(pedaco));
    });

    noDeTexto.parentNode.replaceChild(fragmento, noDeTexto);
  }

  function dividirEmPalavras(titulo) {
    var percorredor = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
    var nosDeTexto = [];

    while (percorredor.nextNode()) {
      nosDeTexto.push(percorredor.currentNode);
    }

    titulo.setAttribute('aria-label', titulo.textContent.replace(/\s+/g, ' ').trim());
    nosDeTexto.forEach(trocarTextoPorPalavras);

    return titulo.querySelectorAll('.palavra-interna');
  }


  function animarTitulos() {
    var titulos = document.querySelectorAll('.section-title, .faq-title, .contato-title');

    titulos.forEach(function (titulo) {
      var palavras = dividirEmPalavras(titulo);

      gsap.from(palavras, {
        yPercent: 110,
        rotate: 4,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: titulo, start: 'top 85%' }
      });
    });
  }

  function animarSubindo(seletor) {
    document.querySelectorAll(seletor).forEach(function (elemento) {
      gsap.from(elemento, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: elemento, start: 'top 88%' }
      });
    });
  }

  function animarEmSequencia(seletorDoGrupo) {
    document.querySelectorAll(seletorDoGrupo).forEach(function (grupo) {
      gsap.from(grupo.children, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: grupo, start: 'top 82%' }
      });
    });
  }


  function animarSaidaDoHero() {
    var hero = document.querySelector('.hero');
    var janela = document.querySelector('.mockup-janela');
    if (!hero || !janela) return;

    var textosDoHero = hero.querySelectorAll('.eyebrow, .hero-title, .hero-subtitle, .acoes');
    var rolagemDoHero = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };

    gsap.fromTo(
      textosDoHero,
      { y: 0, opacity: 1 },
      { y: -80, opacity: 0, ease: 'none', scrollTrigger: rolagemDoHero }
    );

    gsap.fromTo(
      janela,
      { scale: 1, y: 0 },
      { scale: 0.9, y: 60, ease: 'none', scrollTrigger: rolagemDoHero }
    );
  }

  function revelarTelasDosProjetos() {
    document.querySelectorAll('.projeto-tela').forEach(function (tela) {
      var rolagemDaTela = { trigger: tela, start: 'top bottom', end: 'top 55%', scrub: 0.6 };

      gsap.fromTo(
        tela,
        { clipPath: 'inset(14% 14% 14% 14% round 18px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: rolagemDaTela }
      );

      gsap.fromTo(
        tela.querySelector('.projeto-video'),
        { scale: 1.2 },
        { scale: 1, ease: 'none', scrollTrigger: rolagemDaTela }
      );
    });
  }

  function aproximarContato() {
    var contato = document.querySelector('.contato-inner');
    if (!contato) return;

    gsap.fromTo(
      contato,
      { scale: 0.88 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'center center', scrub: true }
      }
    );
  }

  function criarBarraDeProgresso() {
    var barra = document.createElement('div');
    barra.className = 'barra-progresso';
    barra.setAttribute('aria-hidden', 'true');
    document.body.appendChild(barra);

    gsap.fromTo(
      barra,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
      }
    );
  }


  animarTitulos();
  animarSubindo('.section .eyebrow, .contato-texto, .contato .acoes, .planos, .carrossel-controles');
  animarEmSequencia('.diferenciais, .etapas, .cards, .projetos, .faq-lista');
  animarSaidaDoHero();
  revelarTelasDosProjetos();
  aproximarContato();
  criarBarraDeProgresso();

  if (document.fonts) {
    document.fonts.ready.then(function () {
      ScrollTrigger.refresh();
    });
  }
})();
