/* Translational Control Research Group — navigation and homepage gallery controller */
document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.navbar .nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  // Homepage Fotorama-style gallery
  var stage = document.getElementById('gallery-stage');
  var thumbs = document.querySelectorAll('.lab-thumb');
  if (stage && thumbs.length > 0) {
    var stageImg = stage.querySelector('img');
    var stageCaption = stage.querySelector('.lab-gallery-caption');
    var currentIndex = 0;

    function selectSlide(idx) {
      var btn = thumbs[idx];
      if (!btn) return;
      thumbs.forEach(function (t) { t.classList.remove('active'); });
      btn.classList.add('active');
      stageImg.src = btn.getAttribute('data-full');
      stageImg.alt = btn.getAttribute('data-caption') || '';
      if (stageCaption) {
        stageCaption.textContent = btn.getAttribute('data-caption') || '';
      }
      if (btn.getAttribute('data-fit') === 'contain') {
        stage.classList.add('contain-mode');
      } else {
        stage.classList.remove('contain-mode');
      }
      currentIndex = idx;
    }

    thumbs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        selectSlide(idx);
      });
    });

    // Gentle auto-advance when user hasn't clicked recently
    var timer = setInterval(function () {
      selectSlide((currentIndex + 1) % thumbs.length);
    }, 6500);

    thumbs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearInterval(timer);
      });
    });
  }

  // Gentle seasonal snowfall effect inside the TCRG header
  (function initHeaderSnow() {
    var header = document.querySelector('.header');
    if (!header) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var computedPos = window.getComputedStyle(header).position;
    if (computedPos === 'static') {
      header.style.position = 'relative';
    }
    header.style.overflow = 'hidden';

    Array.prototype.forEach.call(header.children, function (child) {
      if (child.nodeType === 1) {
        child.style.position = 'relative';
        child.style.zIndex = '2';
      }
    });

    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    header.insertBefore(canvas, header.firstChild);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var flakes = [];

    function resize() {
      var rect = header.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var targetCount = Math.min(60, Math.max(24, Math.floor(width / 22)));
      while (flakes.length < targetCount) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + Math.random() * 1.8,
          vy: 0.35 + Math.random() * 0.65,
          vx: (Math.random() - 0.5) * 0.28,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.25 + Math.random() * 0.55
        });
      }
      if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    resize();
    window.addEventListener('resize', resize);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(header);
    }

    var rafId = null;
    function step() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.phase += 0.015;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.22;

          if (f.y - f.r > height) {
            f.y = -f.r;
            f.x = Math.random() * width;
          }
          if (f.x < -f.r) f.x = width + f.r;
          if (f.x > width + f.r) f.x = -f.r;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, ' + f.alpha.toFixed(2) + ')';
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(step);
    }

    rafId = window.requestAnimationFrame(step);
  })();
});
