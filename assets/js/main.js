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
    var groundY = 88;
    var flakes = [];

    function resize() {
      var rect = header.getBoundingClientRect();
      var topBar = header.querySelector('.header-top');
      var topRect = topBar ? topBar.getBoundingClientRect() : null;
      var dpr = window.devicePixelRatio || 1;
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      groundY = topRect ? Math.round(topRect.bottom - rect.top) : Math.max(40, height - 48);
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

    // Tiny snowman that waddles in from the right (~4 cm), stops, and gently melts
    var sm = {
      phase: 'wait',
      timer: 0,
      waitDur: 0.6,
      walkDur: 5.2,
      pauseDur: 1.1,
      meltDur: 4.0,
      puddleDur: 2.6,
      restDur: 7.5,
      walkPhase: 0
    };

    function drawSnowball(x, y, rx, ry) {
      ctx.beginPath();
      ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.4, ry), 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fill();
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(205, 218, 232, 0.65)';
      ctx.stroke();
    }

    function drawTinySnowman(x, baseY, progressWalk, tilt, bob, melt, alpha) {
      if (alpha <= 0.01) return;
      var em = melt * melt * (3 - 2 * melt);

      ctx.save();
      ctx.globalAlpha = alpha;

      // Snow puddle forming during melt
      if (em > 0.02) {
        ctx.beginPath();
        ctx.ellipse(x, baseY - 1.1, 4.5 + em * 10.5, 1.0 + em * 1.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(242, 247, 255, ' + (0.78 * Math.min(1, em * 1.4)).toFixed(2) + ')';
        ctx.fill();
      }

      var r1 = 5.2;
      var r2 = 3.9;
      var r3 = 3.0;

      // Vertical positions sink smoothly toward baseY while melting
      var y1 = baseY - r1 * (1 - em * 0.78) - bob * (1 - em);
      var y2 = baseY - 9.4 + em * 7.6 - bob * (1 - em);
      var y3 = baseY - 15.1 + em * 12.8 - bob * (1 - em);

      // Subtle sway pivot around base
      ctx.translate(x, baseY);
      ctx.rotate(tilt * (1 - em * 0.85));
      ctx.translate(-x, -baseY);

      // Bottom & middle snowballs
      drawSnowball(x, y1, r1 * (1 + em * 1.15), r1 * Math.max(0.14, 1 - em * 0.86));
      if (em < 0.94) {
        drawSnowball(x, y2, r2 * (1 + em * 0.75), r2 * Math.max(0.12, 1 - em * 0.88));
      }

      // Tiny twig arms
      if (em < 0.75) {
        var armAlpha = 1 - em / 0.75;
        var armWave = Math.sin(progressWalk) * 1.4;
        ctx.strokeStyle = 'rgba(205, 185, 165, ' + (0.85 * armAlpha).toFixed(2) + ')';
        ctx.lineWidth = 1.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 3.3, y2 - 0.6);
        ctx.lineTo(x - 7.2, y2 - 2.6 + armWave);
        ctx.moveTo(x + 3.3, y2 - 0.6);
        ctx.lineTo(x + 7.2, y2 - 2.0 - armWave);
        ctx.stroke();
      }

      // Oxblood scarf around neck (matches TCRG accent)
      if (em < 0.88) {
        var scarfAlpha = em < 0.55 ? 0.95 : Math.max(0, 1 - (em - 0.55) / 0.33);
        var scarfY = (y2 + y3) * 0.5 + 0.7;
        ctx.fillStyle = 'rgba(163, 36, 46, ' + scarfAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x - 3.6, scarfY - 1.0, 7.2, 2.0, 1) : ctx.rect(x - 3.6, scarfY - 1.0, 7.2, 2.0);
        ctx.fill();
        // Trailing scarf tail to the right while walking left
        var tailShift = Math.sin(progressWalk * 1.3) * 0.9 * (1 - em);
        ctx.beginPath();
        ctx.moveTo(x + 1.8, scarfY);
        ctx.lineTo(x + 5.6, scarfY + 2.8 + tailShift);
        ctx.lineTo(x + 4.0, scarfY + 3.4 + tailShift);
        ctx.lineTo(x + 0.8, scarfY + 0.8);
        ctx.closePath();
        ctx.fill();
      }

      // Head snowball
      if (em < 0.92) {
        drawSnowball(x, y3, r3 * (1 + em * 0.45), r3 * Math.max(0.12, 1 - em * 0.88));
      }

      // Tiny coal eyes + orange carrot nose (facing left)
      if (em < 0.65) {
        var faceAlpha = em < 0.35 ? 1 : 1 - (em - 0.35) / 0.3;
        ctx.fillStyle = 'rgba(18, 20, 23, ' + faceAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(x - 1.3, y3 - 0.8, 0.58, 0, Math.PI * 2);
        ctx.arc(x + 0.5, y3 - 0.8, 0.58, 0, Math.PI * 2);
        ctx.fill();

        // Carrot nose pointing left
        ctx.fillStyle = 'rgba(232, 125, 48, ' + faceAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.moveTo(x - 0.6, y3 + 0.2);
        ctx.lineTo(x - 4.3, y3 + 0.55);
        ctx.lineTo(x - 0.6, y3 + 1.15);
        ctx.closePath();
        ctx.fill();
      }

      // Tiny top hat that tilts softly onto the puddle as he melts
      var hatY = y3 - 2.9 * (1 - em * 0.8) + em * 0.5;
      ctx.save();
      ctx.translate(x + em * 1.6, hatY);
      ctx.rotate(em * 0.42);
      ctx.fillStyle = '#121417';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = 0.6;
      // Brim
      ctx.beginPath();
      ctx.rect(-4.2, -0.8, 8.4, 1.3);
      ctx.fill();
      ctx.stroke();
      // Crown
      ctx.beginPath();
      ctx.rect(-2.7, -4.4, 5.4, 3.8);
      ctx.fill();
      ctx.stroke();
      // Red hat ribbon
      ctx.fillStyle = '#a3242e';
      ctx.fillRect(-2.7, -1.7, 5.4, 1.0);
      ctx.restore();

      ctx.restore();
    }

    var lastTime = null;
    function step(now) {
      if (lastTime === null) lastTime = now;
      var dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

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

        // Advance snowman animation
        sm.timer += dt;
        var walkDist = width >= 620 ? 155 : Math.max(68, Math.round(width * 0.24));
        var startX = width + 14;
        var stopX = width - walkDist;

        if (sm.phase === 'wait') {
          if (sm.timer >= sm.waitDur) {
            sm.phase = 'walk';
            sm.timer = 0;
            sm.walkPhase = 0;
          }
        } else if (sm.phase === 'walk') {
          var p = Math.min(1, sm.timer / sm.walkDur);
          // Smooth gentle deceleration right as it arrives
          var easedP = p < 0.82 ? p / 0.82 * 0.88 : 0.88 + 0.12 * (1 - Math.pow(1 - (p - 0.82) / 0.18, 2));
          var x = startX + (stopX - startX) * easedP;
          sm.walkPhase += dt * 7.2;
          var strideFade = p > 0.85 ? (1 - p) / 0.15 : 1;
          var bob = Math.abs(Math.sin(sm.walkPhase)) * 1.4 * strideFade;
          var tilt = Math.sin(sm.walkPhase) * 0.08 * strideFade;
          drawTinySnowman(x, groundY, sm.walkPhase, tilt, bob, 0, 1);

          if (p >= 1) {
            sm.phase = 'pause';
            sm.timer = 0;
          }
        } else if (sm.phase === 'pause') {
          var pPause = Math.min(1, sm.timer / sm.pauseDur);
          var gentleTilt = Math.sin(pPause * Math.PI * 2) * 0.03;
          drawTinySnowman(stopX, groundY, 0, gentleTilt, 0, 0, 1);

          if (pPause >= 1) {
            sm.phase = 'melt';
            sm.timer = 0;
          }
        } else if (sm.phase === 'melt') {
          var pMelt = Math.min(1, sm.timer / sm.meltDur);
          drawTinySnowman(stopX, groundY, 0, 0, 0, pMelt, 1);

          if (pMelt >= 1) {
            sm.phase = 'puddle';
            sm.timer = 0;
          }
        } else if (sm.phase === 'puddle') {
          var pPuddle = Math.min(1, sm.timer / sm.puddleDur);
          var fadeAlpha = pPuddle < 0.5 ? 1 : Math.max(0, 1 - (pPuddle - 0.5) / 0.5);
          drawTinySnowman(stopX, groundY, 0, 0, 0, 1, fadeAlpha);

          if (pPuddle >= 1) {
            sm.phase = 'wait';
            sm.timer = 0;
            sm.waitDur = sm.restDur;
          }
        }
      }
      window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  })();
});
