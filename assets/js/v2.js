/* =====================================================================
   CDL Uberlândia · Proposta v2 · animações
   Roda depois de site.js. Só mexe na apresentação: nenhum texto muda.
   Tudo é desligado quando o sistema pede menos movimento.
   ===================================================================== */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function onVisible(els, cb, margin) {
    if (!hasIO) { els.forEach(cb); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { cb(en.target); io.unobserve(en.target); } });
    }, { rootMargin: margin || '0px 0px -10% 0px', threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Títulos: palavra por palavra ---------- */
  var SplitTitles = {
    selector: '.h-hero__title, .h-title, .h-head__title, .h-poll__title, .hero__title, .section-title, .together__title, .contact__title, .poll__title, .block-head h2, .page-hero__title, .page-section__title, .cta-band__title',
    init: function () {
      if (reduceMotion || !hasIO) return;
      var titles = $$(this.selector);
      titles.forEach(function (h) {
        var i = 0;
        // percorre os nós de texto e preserva elementos internos (ex.: <em>)
        (function walk(node) {
          Array.prototype.slice.call(node.childNodes).forEach(function (n) {
            if (n.nodeType === 3) {
              var parts = n.textContent.split(/(\s+)/);
              var frag = document.createDocumentFragment();
              parts.forEach(function (p) {
                if (!p) return;
                if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
                var w = document.createElement('span'); w.className = 'w';
                var inner = document.createElement('span'); inner.className = 'w__i';
                inner.style.setProperty('--i', i++);
                inner.textContent = p; w.appendChild(inner); frag.appendChild(w);
              });
              n.parentNode.replaceChild(frag, n);
            } else if (n.nodeType === 1) { walk(n); }
          });
        })(h);
        h.classList.add('is-split');
      });
      onVisible(titles, function (h) { h.classList.add('is-in'); });
    }
  };

  /* ---------- Números que contam até o valor ---------- */
  var CountUp = {
    init: function () {
      var els = $$('.stat__value');
      if (!els.length || reduceMotion) return;
      var fmt = function (n) { return n.toLocaleString('pt-BR'); };
      els.forEach(function (el) {
        var m = el.textContent.match(/^(\D*)([\d.]+)(.*)$/);
        if (!m) return;
        el._v2 = { pre: m[1], to: parseInt(m[2].replace(/\./g, ''), 10), post: m[3], final: el.textContent };
        el.setAttribute('aria-label', el.textContent); // leitores de tela ouvem o valor final
      });
      onVisible(els.filter(function (el) { return el._v2; }), function (el) {
        var d = el._v2, t0 = null, DUR = 1800;
        var ease = function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); };
        (function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / DUR, 1);
          el.textContent = d.pre + fmt(Math.round(d.to * ease(p))) + d.post;
          if (p < 1) requestAnimationFrame(step); else el.textContent = d.final;
        })(performance.now());
      }, '0px 0px -15% 0px');
    }
  };

  /* ---------- Carrossel: barras de progresso no lugar dos pontos ---------- */
  var CarouselBars = {
    init: function () {
      var root = document.querySelector('[data-carousel]');
      if (!root) return;
      var pauseBtn = root.querySelector('[data-pause]');
      var isPaused = function () { return pauseBtn && /^Retomar/.test(pauseBtn.getAttribute('aria-label') || ''); };
      var run = function () {
        var dots = $$('.carousel__dot', root);
        root.classList.toggle('is-paused', isPaused());
        dots.forEach(function (d) { d.classList.remove('is-run'); });
        var active = root.querySelector('.carousel__dot[aria-current="true"]');
        if (active && !isPaused()) { void active.offsetWidth; active.classList.add('is-run'); }
      };
      var mo = new MutationObserver(run);
      mo.observe(root, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-label'] });
      // site.js pausa a rotação com o mouse ou o foco dentro do carrossel e recomeça do zero ao sair
      root.addEventListener('mouseenter', function () { root.classList.add('is-hold'); });
      root.addEventListener('focusin', function () { root.classList.add('is-hold'); });
      var release = function () { root.classList.remove('is-hold'); run(); };
      root.addEventListener('mouseleave', release);
      root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) release(); });
      run();
    }
  };

  /* ---------- Cartões de desafio: o preenchimento nasce de onde o mouse entra ---------- */
  var CardFill = {
    init: function () {
      $$('.h-card').forEach(function (c) {
        var at = function (e) {
          var r = c.getBoundingClientRect();
          c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          c.style.setProperty('--my', (e.clientY - r.top) + 'px');
        };
        c.addEventListener('pointerenter', at);
        c.addEventListener('pointerleave', at); // recolhe em direção à saída
      });
    }
  };

  /* ---------- Desafios: sanfona horizontal em telas largas com mouse ---------- */
  var Accordion = {
    init: function () {
      var list = document.querySelector('.h-sol__list');
      if (!list) return;
      var cards = $$('.h-card', list), timer = null;
      var mq = window.matchMedia('(min-width: 1100px) and (hover: hover)');
      var setActive = function (c) { cards.forEach(function (x) { x.classList.toggle('is-active', x === c); }); };
      var apply = function () {
        if (mq.matches) {
          list.classList.add('is-accordion');
          if (!list.querySelector('.h-card.is-active')) setActive(cards[0]);
        } else { list.classList.remove('is-accordion'); }
      };
      cards.forEach(function (c) {
        c.addEventListener('mouseenter', function () {
          if (!list.classList.contains('is-accordion')) return;
          clearTimeout(timer); timer = setTimeout(function () { setActive(c); }, 90); // evita trocas ao só cruzar o mouse
        });
        c.addEventListener('focus', function () { if (list.classList.contains('is-accordion')) setActive(c); });
      });
      list.addEventListener('mouseleave', function () { clearTimeout(timer); });
      mq.addEventListener ? mq.addEventListener('change', apply) : mq.addListener(apply);
      apply();
    }
  };

  /* ---------- Depoimentos: um em destaque por vez, trocado pelas fotos ---------- */
  var QuoteTabs = {
    init: function () {
      var section = document.querySelector('.h-quotes'), wrap = document.querySelector('[data-quote-tabs]');
      if (!section || !wrap) return;
      var grid = section.querySelector('.h-quotes__grid'), figs = $$('.h-quote', grid);
      if (figs.length < 2) return;
      var index = 0, timer = null, hold = false, DELAY = 8000;
      wrap.setAttribute('role', 'tablist');
      wrap.setAttribute('aria-label', 'Depoimentos');
      var tabs = figs.map(function (f, i) {
        f.removeAttribute('data-reveal'); f.classList.remove('is-visible');
        f.id = 'depo-' + (i + 1); f.setAttribute('role', 'tabpanel');
        var name = (f.querySelector('.h-quote__name') || {}).textContent || '';
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'h-qtab'; b.id = 'depo-tab-' + (i + 1);
        b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', f.id);
        b.setAttribute('aria-label', 'Depoimento de ' + name);
        var img = document.createElement('img');
        img.src = f.querySelector('.h-quote__avatar').src; img.alt = ''; img.width = 60; img.height = 60;
        b.appendChild(img); wrap.appendChild(b);
        f.setAttribute('aria-labelledby', b.id);
        b.addEventListener('click', function () { go(i, true); });
        return b;
      });
      grid.classList.add('is-tabs');
      function schedule() {
        clearTimeout(timer);
        tabs.forEach(function (t) { t.classList.remove('is-run'); });
        if (reduceMotion || hold) return;
        void tabs[index].offsetWidth; tabs[index].classList.add('is-run');
        timer = setTimeout(function () { go(index + 1); }, DELAY);
      }
      function go(i, focus) {
        index = (i + figs.length) % figs.length;
        figs.forEach(function (f, n) { f.classList.toggle('is-active', n === index); });
        tabs.forEach(function (t, n) { t.setAttribute('aria-selected', n === index ? 'true' : 'false'); t.tabIndex = n === index ? 0 : -1; });
        if (focus) tabs[index].focus();
        schedule();
      }
      wrap.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, true); }
      });
      section.addEventListener('mouseenter', function () { hold = true; section.classList.add('is-hold'); clearTimeout(timer); });
      section.addEventListener('mouseleave', function () { hold = false; section.classList.remove('is-hold'); schedule(); });
      go(0);
    }
  };

  /* Aviso de proposta (remover ao publicar oficialmente) */
  var ProposalNote = {
    init: function () {
      var n = document.createElement('div');
      n.className = 'proposal-note';
      n.setAttribute('role', 'note');
      n.innerHTML = '<strong>Proposta de redesign</strong> · versão de avaliação, não é o site oficial. Depoimentos e imagens são ilustrativos e os formulários não enviam dados.';
      document.body.insertBefore(n, document.body.firstChild);
    }
  };

  [ProposalNote, SplitTitles, CountUp, CarouselBars, CardFill, Accordion, QuoteTabs].forEach(function (m) { try { m.init(); } catch (err) { if (window.console) console.error(err); } });
})();
