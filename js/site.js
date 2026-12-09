/* Stick Around — small bits of interactivity:
   mobile menu, "How it works" accordions, sliders, and the photo gallery layout. */
(function () {
  // ---- Mobile menu ----
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      if (!open) document.body.classList.remove('sub-open');
    });
  }
  document.querySelectorAll('[data-open-sub]').forEach(function (b) {
    b.addEventListener('click', function () { document.body.classList.add('sub-open'); });
  });
  document.querySelectorAll('[data-close-sub]').forEach(function (b) {
    b.addEventListener('click', function () { document.body.classList.remove('sub-open'); });
  });

  // ---- Accordions: one item open at a time ----
  document.querySelectorAll('.accordion').forEach(function (acc) {
    acc.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var li = btn.parentElement;
        var wasOpen = li.classList.contains('open');
        acc.querySelectorAll('li').forEach(function (x) {
          x.classList.remove('open');
          x.querySelector('button').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });
  });

  // ---- Sliders (reviews, what's included) ----
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel-track');
    var items = track.children;
    var prev = root.querySelector('.prev');
    var next = root.querySelector('.next');
    var loop = root.hasAttribute('data-loop');
    var i = 0;
    function step() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return items[0].getBoundingClientRect().width + gap;
    }
    function maxIndex() {
      var visible = Math.max(1, Math.floor((root.clientWidth + 1) / step()));
      return Math.max(0, items.length - visible);
    }
    function go(n) {
      var max = maxIndex();
      if (loop) { i = n < 0 ? max : (n > max ? 0 : n); }
      else { i = Math.min(Math.max(n, 0), max); }
      track.style.transform = 'translateX(' + (-i * step()) + 'px)';
      if (!loop) { prev.disabled = i === 0; next.disabled = i >= max; }
    }
    prev.addEventListener('click', function () { go(i - 1); });
    next.addEventListener('click', function () { go(i + 1); });
    window.addEventListener('resize', function () { go(i); });
    // swipe on phones
    var x0 = null;
    track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    go(0);
  });

  // ---- Gallery: place each photo in the shortest column (like the old site) ----
  var gallery = document.querySelector('.gallery');
  if (gallery) {
    var photos = Array.prototype.slice.call(gallery.querySelectorAll('img'));
    var layoutCols = 0;
    function layout() {
      var cols = window.innerWidth < 768 ? 2 : 3;
      if (cols === layoutCols) return;
      layoutCols = cols;
      gallery.innerHTML = '';
      var colEls = [], heights = [];
      for (var c = 0; c < cols; c++) {
        var d = document.createElement('div');
        d.className = 'gallery-col';
        gallery.appendChild(d); colEls.push(d); heights.push(0);
      }
      photos.forEach(function (img) {
        var ratio = img.getAttribute('height') / img.getAttribute('width');
        var k = heights.indexOf(Math.min.apply(null, heights));
        colEls[k].appendChild(img);
        heights[k] += ratio + 0.1; // 0.1 approximates the gap between photos
      });
    }
    layout();
    window.addEventListener('resize', layout);
  }
})();

/* Scroll animations: fade things up as they come into view.
   The matching CSS is at the bottom of css/style.css. */
(function () {
  var root = document.documentElement;
  window.__rv = true;
  if (!root.classList.contains('anim')) return;
  var SEL = 'main :is(h1, h2, h3, h4, p, ul, img, .btn-wrap, .carousel, .accordion, form, .addon, .arrows):not(.carousel *, .accordion *, form *, .addon *, .form-thanks, .form-thanks *, .ticker *)';
  var els;
  try { els = document.querySelectorAll(SEL); } catch (e) { root.classList.remove('anim'); return; }
  if (!('IntersectionObserver' in window)) { root.classList.remove('anim'); return; }
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.transitionDelay = Math.min(n++ * 90, 450) + 'ms';
      e.target.classList.add('rv-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
