/* =====================================================================
   CDL Uberlândia · Home · scripts
   ===================================================================== */
(function () {
  'use strict';

  /* Configuração: preencha os endereços oficiais quando disponíveis. */
  var CONFIG = {
    whatsapp: '',      // somente números com DDI e DDD, ex.: '5534XXXXXXXXX'
    instagram: '',
    linkedin: '',
    facebook: '',
    youtube: '',
    appStore: '',
    googlePlay: ''
  };

  var doc = document.documentElement;
  doc.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Links configuráveis ---------- */
  var Links = {
    init: function () {
      $$('[data-whatsapp]').forEach(function (a) {
        if (CONFIG.whatsapp) {
          a.href = 'https://wa.me/' + CONFIG.whatsapp;
          a.target = '_blank'; a.rel = 'noopener';
        } // sem número: o link leva ao formulário de contato (#contato)
      });
      $$('[data-link]').forEach(function (a) {
        var url = CONFIG[a.getAttribute('data-link')];
        if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('data-pending'); }
        else {
          a.setAttribute('aria-disabled', 'true');
          a.title = 'Endereço a ser informado';
          a.addEventListener('click', function (e) { e.preventDefault(); });
        }
      });
    }
  };

  /* ---------- Imagens: fallback elegante se a foto não carregar ---------- */
  var Images = {
    init: function () {
      $$('img').forEach(function (img) {
        if (!img.getAttribute('src') || img.src.indexOf('data:') === 0) return;
        var fail = function () { img.classList.add('is-broken'); if (img.parentElement) img.parentElement.classList.add('img-fallback'); };
        if (img.complete && img.naturalWidth === 0 && img.getAttribute('loading') !== 'lazy') fail();
        img.addEventListener('error', fail);
      });
      window.addEventListener('load', function () { doc.classList.add('is-loaded'); });
    }
  };

  /* ---------- Cabeçalho ---------- */
  var Header = {
    init: function () {
      var header = $('.header');
      if (!header) return;
      var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 40); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  };

  /* ---------- Utilitário: prender foco em diálogos ---------- */
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', container).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Menu mobile ---------- */
  var Menu = {
    init: function () {
      var drawer = $('#menu-mobile'), toggle = $('[data-menu-open]');
      if (!drawer || !toggle) return;
      var panel = $('.drawer__panel', drawer), lastFocus;
      var open = function () {
        lastFocus = document.activeElement;
        drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
        setTimeout(function () { $('.drawer__close', drawer).focus(); }, 50);
      };
      var close = function () {
        drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
      };
      toggle.addEventListener('click', open);
      $$('[data-menu-close]', drawer).forEach(function (b) { b.addEventListener('click', close); });
      $$('a', drawer).forEach(function (a) { a.addEventListener('click', close); });
      drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); trapFocus(panel, e); });
      window.matchMedia('(min-width: 1261px)').addEventListener('change', function (m) { if (m.matches && drawer.classList.contains('is-open')) close(); });
      this.close = close;
    }
  };

  /* ---------- Busca ---------- */
  var Search = {
    init: function () {
      var box = $('#busca');
      if (!box) return;
      var input = $('input', box), lastFocus;
      var open = function () {
        if (Menu.close && $('#menu-mobile').classList.contains('is-open')) Menu.close();
        lastFocus = document.activeElement;
        box.classList.add('is-open'); document.body.style.overflow = 'hidden';
        setTimeout(function () { input.focus(); }, 30);
      };
      var close = function () { box.classList.remove('is-open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
      $$('[data-search-open]').forEach(function (b) { b.addEventListener('click', open); });
      $('[data-search-close]', box).addEventListener('click', close);
      box.addEventListener('click', function (e) { if (e.target === box) close(); });
      box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); trapFocus(box, e); });
    }
  };

  /* ---------- Carrossel de campanhas ---------- */
  var Carousel = {
    init: function () {
      var root = $('[data-carousel]');
      if (!root) return;
      var track = $('.carousel__track', root), slides = $$('.campaign', root), dotsWrap = $('[data-dots]', root);
      var pauseBtn = $('[data-pause]', root), index = 0, timer = null, paused = reduceMotion, hover = false, DELAY = 7000;
      if (slides.length < 2) { $$('.carousel__arrow, .carousel__controls', root).forEach(function (el) { el.hidden = true; }); return; }
      var dots = slides.map(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'carousel__dot';
        b.setAttribute('aria-label', 'Ir para a campanha ' + (i + 1));
        b.addEventListener('click', function () { go(i); });
        dotsWrap.appendChild(b); return b;
      });
      function go(i) {
        index = (i + slides.length) % slides.length;
        track.style.transform = 'translateX(' + (-100 * index) + '%)';
        slides.forEach(function (s, n) {
          var active = n === index;
          s.setAttribute('aria-hidden', active ? 'false' : 'true');
          $$('a,button', s).forEach(function (el) { el.tabIndex = active ? 0 : -1; });
        });
        dots.forEach(function (d, n) { d.setAttribute('aria-current', n === index ? 'true' : 'false'); });
        restart();
      }
      function restart() { clearInterval(timer); if (!paused && !hover) timer = setInterval(function () { go(index + 1); }, DELAY); }
      function setPaused(p) {
        paused = p; restart();
        pauseBtn.setAttribute('aria-label', p ? 'Retomar rotação automática' : 'Pausar rotação automática');
        $('use', pauseBtn).setAttribute('href', p ? '#i-play' : '#i-pause');
      }
      $('[data-prev]', root).addEventListener('click', function () { go(index - 1); });
      $('[data-next]', root).addEventListener('click', function () { go(index + 1); });
      pauseBtn.addEventListener('click', function () { setPaused(!paused); });
      root.addEventListener('mouseenter', function () { hover = true; restart(); });
      root.addEventListener('mouseleave', function () { hover = false; restart(); });
      root.addEventListener('focusin', function () { hover = true; restart(); });
      root.addEventListener('focusout', function () { hover = false; restart(); });
      root.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(index - 1); if (e.key === 'ArrowRight') go(index + 1); });
      /* gesto de arrastar no celular */
      var x0 = null;
      track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      track.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
        x0 = null;
      });
      setPaused(paused); go(0);
    }
  };

  /* ---------- Animações de entrada ---------- */
  var Reveal = {
    init: function () {
      var els = $$('[data-reveal]');
      if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-visible'); }); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      els.forEach(function (el) { io.observe(el); });
    }
  };

  /* ---------- Formulários: validação acessível (envio nativo ao back-end) ---------- */
  var Forms = {
    init: function () {
      $$('form[data-validate]').forEach(function (form) {
        var msg = $('.form-msg', form) || (form.classList.contains('newsletter') ? $('[data-for="newsletter"]') : null);
        form.addEventListener('submit', function (e) {
          var invalid = $$('input,select,textarea', form).filter(function (f) {
            var bad = !f.checkValidity();
            if (f.type !== 'radio') f.setAttribute('aria-invalid', bad ? 'true' : 'false');
            return bad;
          });
          if (invalid.length) {
            e.preventDefault();
            if (msg) {
              msg.classList.add('form-msg--error');
              var first = invalid[0];
              msg.textContent = first.type === 'radio' ? 'Escolha uma opção para votar.'
                : first.type === 'checkbox' ? 'Para continuar, autorize o contato conforme a política de privacidade.'
                : first.type === 'email' && first.value ? 'Informe um e-mail válido.'
                : 'Preencha os campos obrigatórios.';
            }
            invalid[0].focus();
          } else if (msg) { msg.classList.remove('form-msg--error'); msg.textContent = 'Enviando…'; }
        });
        form.addEventListener('input', function (e) {
          if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) e.target.setAttribute('aria-invalid', 'false');
          if (msg && msg.classList.contains('form-msg--error')) { msg.textContent = ''; msg.classList.remove('form-msg--error'); }
        });
      });
    }
  };

  /* Reaproveita o logotipo do cabeçalho no menu mobile (evita duplicar o base64) */
  $$('[data-logo-clone]').forEach(function (img) { img.src = $('.header__logo img').src; });

  /* ---------- Parallax discreto (desligado com movimento reduzido) ---------- */
  var Parallax = {
    init: function () {
      var layers = $$('[data-parallax]');
      if (!layers.length || reduceMotion) return;
      var ticking = false, SPEED = 0.18;
      var update = function () {
        var vh = window.innerHeight;
        layers.forEach(function (layer) {
          var r = layer.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          var offset = (r.top + r.height / 2 - vh / 2) * -SPEED;
          layer.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
        });
        ticking = false;
      };
      var onScroll = function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      update();
    }
  };

  /* ---------- Menus suspensos (mouse, teclado e toque) ---------- */
  var Dropdowns = {
    init: function () {
      var items = $$('[data-dd]');
      if (!items.length) return;
      var timers = new WeakMap();
      var closeAll = function (except) { items.forEach(function (it) { if (it !== except) set(it, false); }); };
      var set = function (it, open) {
        it.classList.toggle('is-open', open);
        var top = $('.nav__top', it); if (top) top.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      items.forEach(function (it) {
        var top = $('.nav__top', it);
        it.addEventListener('mouseenter', function () { clearTimeout(timers.get(it)); closeAll(it); set(it, true); });
        it.addEventListener('mouseleave', function () { timers.set(it, setTimeout(function () { set(it, false); }, 160)); });
        it.addEventListener('focusin', function () { if (it._esc) return; closeAll(it); set(it, true); });
        it.addEventListener('focusout', function (e) { if (!it.contains(e.relatedTarget)) { it._esc = false; set(it, false); } });
        it.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && it.classList.contains('is-open')) { it._esc = true; set(it, false); top.focus(); }
        });
        // Toque: o primeiro toque abre o menu; o segundo segue o link
        top.addEventListener('click', function (e) {
          if (window.matchMedia('(hover: none)').matches && !it.classList.contains('is-open')) { e.preventDefault(); closeAll(it); set(it, true); }
        });
      });
      document.addEventListener('click', function (e) { if (!e.target.closest('[data-dd]')) closeAll(); });
      // Menu do celular: acordeão
      $$('.acc__btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var open = b.getAttribute('aria-expanded') !== 'true';
          b.setAttribute('aria-expanded', open ? 'true' : 'false');
          document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
        });
      });
    }
  };

  [Links, Images, Header, Menu, Search, Carousel, Reveal, Forms, Parallax, Dropdowns].forEach(function (m) { try { m.init(); } catch (err) { if (window.console) console.error(err); } });
})();
