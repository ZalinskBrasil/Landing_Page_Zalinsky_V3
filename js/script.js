(function () {
  var root = document.getElementById('zalinsky-landing');
  if (!root) return;
  root.classList.add('is-js');

  var header = root.querySelector('#zk-header'),
      toggle = root.querySelector('#zk-menu-toggle'),
      OFFSET = 80;

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  toggle.addEventListener('click', function () {
    setMenu(!header.classList.contains('is-open'));
  });

  root.addEventListener('click', function (e) {
    var link = e.target.closest('.zk-js-scroll');
    if (!link) return;
    var id = link.getAttribute('href');
    if (!id || id.charAt(0) !== '#') return;
    var target = root.querySelector(id);
    if (!target) return;

    e.preventDefault();
    setMenu(false);
    setNovo(false);
    window.scrollTo({
      top: Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - OFFSET),
      behavior: 'smooth'
    });
  });

  var novo = root.querySelector('#zk-novo'),
      nbtn = novo.querySelector('.zk-novo__btn');

  function setNovo(open) {
    novo.classList.toggle('is-open', open);
    nbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  nbtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setNovo(!novo.classList.contains('is-open'));
  });

  novo.querySelector('.zk-novo__x').addEventListener('click', function () {
    setNovo(false);
    nbtn.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNovo(false);
  });

  document.addEventListener('click', function (e) {
    if (!novo.contains(e.target)) setNovo(false);
  });

  var secHidden = false,
      cookieOpen = false;

  function updateNovo() {
    var h = secHidden || cookieOpen;
    novo.classList.toggle('is-hidden', h);
    if (h) setNovo(false);
  }

  var hideEls = root.querySelectorAll('#protecao,#contato,.zk-footer'),
      seen = new Map();

  if ('IntersectionObserver' in window) {
    var hio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        seen.set(en.target, en.isIntersecting);
      });
      var any = false;
      seen.forEach(function (v) {
        if (v) any = true;
      });
      secHidden = any;
      updateNovo();
    }, { rootMargin: '0px 0px -80px 0px' });

    hideEls.forEach(function (el) {
      hio.observe(el);
    });
  }

  /* Cookies e analytics */
  var bar = root.querySelector('#zk-cookie'),
      KEY = 'zk-cookies';

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function store(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
  }

  function loadAnalytics() {
    /* Para ativar o Google Analytics: troque G-XXXXXXXXXX pelo seu código e remova os marcadores de comentário.
    var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX';document.head.appendChild(t);
    window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');
    */
  }

  function closeBar(v) {
    store(v);
    bar.hidden = true;
    cookieOpen = false;
    updateNovo();
    if (v === 'accepted') loadAnalytics();
  }

  if (bar) {
    var st = stored();
    if (!st) {
      bar.hidden = false;
      cookieOpen = true;
      updateNovo();
    } else if (st === 'accepted') {
      loadAnalytics();
    }

    bar.querySelector('[data-zk="accept"]').addEventListener('click', function () {
      closeBar('accepted');
    });

    bar.querySelector('[data-zk="refuse"]').addEventListener('click', function () {
      closeBar('refused');
    });
  }

  function onScroll() {
    header.classList.toggle('is-scrolled', window.pageYOffset > 16);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var items = root.querySelectorAll('.zk-reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
