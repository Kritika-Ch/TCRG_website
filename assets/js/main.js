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

    // Tiny snowman delivers activated mRNA to a waiting ribosome (~4.5 cm from right); only the snowman melts
    var sm = {
      phase: 'walk',
      timer: 0,
      walkDur: 4.8,
      sunInDur: 1.4,
      meltDur: 4.0,
      sunOutDur: 2.6,
      snowOnlyDur: 4.2,
      walkPhase: 0,
      hasDockedMRNA: false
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

    function drawRibosome(cx, baseY, scale, dockedGlow) {
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(scale, scale);

      // Soft warm initiation aura while translation is active
      if (dockedGlow > 0.01) {
        var aura = ctx.createRadialGradient(0, -10, 2, 0, -10, 22);
        aura.addColorStop(0, 'rgba(255, 222, 130, ' + (0.34 * dockedGlow).toFixed(2) + ')');
        aura.addColorStop(1, 'rgba(255, 222, 130, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -10, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      // 40S small subunit resting cleanly on ground (warm gold bean)
      ctx.fillStyle = '#e4c270';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.60)';
      ctx.lineWidth = 0.72;
      ctx.beginPath();
      ctx.ellipse(0, -3.5, 7.8, 3.4, 0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 60S large subunit (teal dome above the mRNA channel)
      ctx.fillStyle = '#5ba4b8';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.lineWidth = 0.78;
      ctx.beginPath();
      ctx.ellipse(0.4, -11.0, 9.6, 5.7, -0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Subtle highlight crescent on 60S
      ctx.strokeStyle = 'rgba(220, 246, 252, 0.36)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(-1.2, -11.7, 5.6, Math.PI * 1.1, Math.PI * 1.65);
      ctx.stroke();

      ctx.restore();
    }

    function drawActivatedMRNA(x, y, wavePhase, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Wavy golden activated mRNA strand
      ctx.strokeStyle = '#ffd978';
      ctx.lineWidth = 1.95;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10.5, 0);
      for (var dx = -9.5; dx <= 10.5; dx += 2) {
        var dy = Math.sin(dx * 0.62 + wavePhase) * 1.8;
        ctx.lineTo(dx, dy);
      }
      ctx.stroke();

      // 5' m7G cap bead on leading left end
      var capY = Math.sin(-10.5 * 0.62 + wavePhase) * 1.4;
      ctx.fillStyle = '#d94854';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.arc(-11.2, capY, 2.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    function drawTinySnowman(x, baseY, progressWalk, tilt, bob, melt, alpha, handCallback) {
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

      var y1 = baseY - r1 * (1 - em * 0.78) - bob * (1 - em);
      var y2 = baseY - 9.4 + em * 7.6 - bob * (1 - em);
      var y3 = baseY - 15.1 + em * 12.8 - bob * (1 - em);

      ctx.save();
      ctx.translate(x, baseY);
      ctx.rotate(tilt * (1 - em * 0.85));
      ctx.translate(-x, -baseY);

      drawSnowball(x, y1, r1 * (1 + em * 1.15), r1 * Math.max(0.14, 1 - em * 0.86));
      if (em < 0.94) {
        drawSnowball(x, y2, r2 * (1 + em * 0.75), r2 * Math.max(0.12, 1 - em * 0.88));
      }

      var handX = x - 9.0;
      var handY = (y2 - 2.3) * (1 - em) + (baseY - 4.4) * em;
      if (em < 0.75) {
        var armAlpha = 1 - em / 0.75;
        var armWave = Math.sin(progressWalk) * 1.2 * (1 - em);
        ctx.strokeStyle = 'rgba(205, 185, 165, ' + (0.88 * armAlpha).toFixed(2) + ')';
        ctx.lineWidth = 1.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 3.2, y2 - 0.5);
        ctx.lineTo(handX + 1.5, handY + 1.2);
        ctx.moveTo(x + 3.3, y2 - 0.6);
        ctx.lineTo(x + 6.9, y2 - 1.8 - armWave);
        ctx.stroke();
      }

      if (em < 0.88) {
        var scarfAlpha = em < 0.55 ? 0.95 : Math.max(0, 1 - (em - 0.55) / 0.33);
        var scarfY = (y2 + y3) * 0.5 + 0.7;
        ctx.fillStyle = 'rgba(163, 36, 46, ' + scarfAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x - 3.6, scarfY - 1.0, 7.2, 2.0, 1) : ctx.rect(x - 3.6, scarfY - 1.0, 7.2, 2.0);
        ctx.fill();
        var tailShift = Math.sin(progressWalk * 1.3) * 0.9 * (1 - em);
        ctx.beginPath();
        ctx.moveTo(x + 1.8, scarfY);
        ctx.lineTo(x + 5.6, scarfY + 2.8 + tailShift);
        ctx.lineTo(x + 4.0, scarfY + 3.4 + tailShift);
        ctx.lineTo(x + 0.8, scarfY + 0.8);
        ctx.closePath();
        ctx.fill();
      }

      if (em < 0.92) {
        drawSnowball(x, y3, r3 * (1 + em * 0.45), r3 * Math.max(0.12, 1 - em * 0.88));
      }

      if (em < 0.65) {
        var faceAlpha = em < 0.35 ? 1 : 1 - (em - 0.35) / 0.3;
        ctx.fillStyle = 'rgba(18, 20, 23, ' + faceAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(x - 1.3, y3 - 0.8, 0.58, 0, Math.PI * 2);
        ctx.arc(x + 0.5, y3 - 0.8, 0.58, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(232, 125, 48, ' + faceAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.moveTo(x - 0.6, y3 + 0.2);
        ctx.lineTo(x - 4.3, y3 + 0.55);
        ctx.lineTo(x - 0.6, y3 + 1.15);
        ctx.closePath();
        ctx.fill();
      }

      var hatY = y3 - 2.9 * (1 - em * 0.8) + em * 0.5;
      ctx.save();
      ctx.translate(x + em * 1.6, hatY);
      ctx.rotate(em * 0.42);
      ctx.fillStyle = '#121417';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.rect(-4.2, -0.8, 8.4, 1.3);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.rect(-2.7, -4.4, 5.4, 3.8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#a3242e';
      ctx.fillRect(-2.7, -1.7, 5.4, 1.0);
      ctx.restore();

      ctx.restore(); // undo snowman sway

      if (handCallback) {
        handCallback(handX, handY, em);
      }

      ctx.restore();
    }

    function drawSun(sunAmt, timeSec) {
      if (sunAmt <= 0.01) return;
      var sx = width - 48;
      var sy = 26 - (1 - sunAmt) * 18;

      ctx.save();
      ctx.globalAlpha = sunAmt;

      // Option B: Warm golden-amber glow spreading softly across the right side of the header
      var wash = ctx.createLinearGradient(width * 0.35, 0, width, groundY);
      wash.addColorStop(0, 'rgba(255, 198, 92, 0)');
      wash.addColorStop(0.55, 'rgba(255, 194, 88, ' + (0.09 * sunAmt).toFixed(3) + ')');
      wash.addColorStop(1, 'rgba(255, 184, 72, ' + (0.20 * sunAmt).toFixed(3) + ')');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, groundY);

      var glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 52);
      glow.addColorStop(0, 'rgba(255, 226, 138, 0.42)');
      glow.addColorStop(0.45, 'rgba(255, 199, 95, 0.16)');
      glow.addColorStop(1, 'rgba(255, 199, 95, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy, 52, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(timeSec * 0.25);
      ctx.strokeStyle = 'rgba(255, 224, 132, 0.72)';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      for (var r = 0; r < 10; r++) {
        var ang = (r / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 12.5, Math.sin(ang) * 12.5);
        ctx.lineTo(Math.cos(ang) * 17.2, Math.sin(ang) * 17.2);
        ctx.stroke();
      }
      ctx.restore();

      var core = ctx.createRadialGradient(sx - 2, sy - 2, 1, sx, sy, 9.5);
      core.addColorStop(0, '#fff4bf');
      core.addColorStop(0.65, '#ffd46b');
      core.addColorStop(1, '#f3af3d');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(sx, sy, 9.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    var lastTime = null;
    function step(now) {
      if (lastTime === null) lastTime = now;
      var dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        sm.timer += dt;

        var sunAmt = 0;
        var snowAmt = 1;
        var walkDist = width >= 620 ? 155 : Math.max(68, Math.round(width * 0.24));
        var startX = width + 14;
        var stopX = width - walkDist;
        var riboX = stopX - 30;
        var riboScale = 1.38;
        var mrnaScale = 1.28;
        var cleftY = groundY - 9.4;

        if (sm.phase === 'walk') {
          snowAmt = 1;
          sunAmt = 0;
        } else if (sm.phase === 'sunIn') {
          var ps = Math.min(1, sm.timer / sm.sunInDur);
          sunAmt = ps;
          snowAmt = 1 - ps;
        } else if (sm.phase === 'melt') {
          sunAmt = 1;
          snowAmt = 0;
        } else if (sm.phase === 'sunOut') {
          var po = Math.min(1, sm.timer / sm.sunOutDur);
          sunAmt = Math.max(0, 1 - Math.max(0, (po - 0.35) / 0.65));
          snowAmt = Math.max(0, (po - 0.45) / 0.55);
        } else if (sm.phase === 'snowOnly') {
          sunAmt = 0;
          snowAmt = 1;
        }

        // Draw warm sun & glow behind snow and elements
        drawSun(sunAmt, now / 1000);

        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.phase += 0.015;
          f.y += f.vy * (0.35 + 0.65 * snowAmt);
          f.x += f.vx + Math.sin(f.phase) * 0.22;

          if (f.y - f.r > height) {
            f.y = -f.r;
            f.x = Math.random() * width;
          }
          if (f.x < -f.r) f.x = width + f.r;
          if (f.x > width + f.r) f.x = -f.r;

          if (snowAmt > 0.01) {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, ' + (f.alpha * snowAmt).toFixed(2) + ')';
            ctx.fill();
          }
        }

        // Ribosome stays permanently on the website
        var dockedGlow = sm.hasDockedMRNA ? (0.45 + 0.15 * Math.sin(now / 320)) : 0;
        if (sm.phase === 'sunIn') {
          dockedGlow = Math.max(dockedGlow, Math.min(1, sm.timer / sm.sunInDur));
        } else if (sm.phase === 'melt') {
          dockedGlow = 0.72 + 0.25 * Math.sin(now / 260);
        }
        drawRibosome(riboX, groundY, riboScale, dockedGlow);

        // Once docked, activated mRNA also stays permanently on the ribosome
        if (sm.hasDockedMRNA) {
          drawActivatedMRNA(riboX, cleftY, now / 240, mrnaScale);
        }

        if (sm.phase === 'walk') {
          var p = Math.min(1, sm.timer / sm.walkDur);
          var easedP = p < 0.82 ? p / 0.82 * 0.88 : 0.88 + 0.12 * (1 - Math.pow(1 - (p - 0.82) / 0.18, 2));
          var x = startX + (stopX - startX) * easedP;
          sm.walkPhase += dt * 7.2;
          var strideFade = p > 0.85 ? (1 - p) / 0.15 : 1;
          var bob = Math.abs(Math.sin(sm.walkPhase)) * 1.4 * strideFade;
          var tilt = Math.sin(sm.walkPhase) * 0.08 * strideFade;
          drawTinySnowman(x, groundY, sm.walkPhase, tilt, bob, 0, 1, function (hx, hy) {
            drawActivatedMRNA(hx - 6, hy, now / 180, mrnaScale);
          });

          if (p >= 1) {
            sm.phase = 'sunIn';
            sm.timer = 0;
          }
        } else if (sm.phase === 'sunIn') {
          var pIn = Math.min(1, sm.timer / sm.sunInDur);
          var handOff = Math.min(1, pIn * 1.3);
          drawTinySnowman(stopX, groundY, 0, -0.05 * handOff, 0, 0, 1, function (hx, hy) {
            if (!sm.hasDockedMRNA || handOff < 0.99) {
              var mx = (hx - 6) + (riboX - (hx - 6)) * handOff;
              var my = hy + (cleftY - hy) * handOff;
              drawActivatedMRNA(mx, my, now / 180, mrnaScale);
            }
          });

          if (pIn >= 1) {
            sm.hasDockedMRNA = true;
            sm.phase = 'melt';
            sm.timer = 0;
          }
        } else if (sm.phase === 'melt') {
          var pMelt = Math.min(1, sm.timer / sm.meltDur);
          drawTinySnowman(stopX, groundY, 0, 0, 0, pMelt, 1, null);

          if (pMelt >= 1) {
            sm.phase = 'sunOut';
            sm.timer = 0;
          }
        } else if (sm.phase === 'sunOut') {
          var pOut = Math.min(1, sm.timer / sm.sunOutDur);
          var fadeAlpha = pOut < 0.45 ? 1 : Math.max(0, 1 - (pOut - 0.45) / 0.55);
          drawTinySnowman(stopX, groundY, 0, 0, 0, 1, fadeAlpha, null);

          if (pOut >= 1) {
            sm.phase = 'snowOnly';
            sm.timer = 0;
          }
        } else if (sm.phase === 'snowOnly') {
          if (sm.timer >= sm.snowOnlyDur) {
            sm.phase = 'walk';
            sm.timer = 0;
            sm.walkPhase = 0;
          }
        }
      }
      window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  })();

  // Attach flying Harry Potter over tagged profile box elements (e.g. Tanaya Kole's box)
  if (window.attachHarryToBox) {
    document.querySelectorAll('[data-harry-box]').forEach(function (el) {
      window.attachHarryToBox(el);
    });
  }
});

// Global helper so dynamically built grids/lists can attach the broom-flying Harry Potter cleanly
window.attachHarryToBox = function (boxEl) {
  if (!boxEl || boxEl.getAttribute('data-harry-attached') === '1') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  boxEl.setAttribute('data-harry-attached', '1');

  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.position = 'absolute';
  canvas.style.top = '-28px';
  canvas.style.left = '-12px';
  canvas.style.width = 'calc(100% + 24px)';
  canvas.style.height = '68px';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '6';
  boxEl.appendChild(canvas);

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var cw = 220;
  var ch = 68;
  var hovering = false;
  boxEl.addEventListener('mouseenter', function () { hovering = true; });
  boxEl.addEventListener('mouseleave', function () { hovering = false; });

  function resize() {
    var r = canvas.getBoundingClientRect();
    var dpr = window.devicePixelRatio || 1;
    cw = Math.max(80, Math.floor(r.width));
    ch = Math.max(40, Math.floor(r.height));
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(boxEl);
  }

  var sparks = [];
  var lastTime = null;
  var elapsed = 0;

  function drawHarryOnBroom(x, y, t, dir, pitch) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(pitch);
    ctx.scale(1.08, 1.08);
    if (dir < 0) ctx.scale(-1, 1);

    // Broomstick angled gracefully in flight
    ctx.save();
    ctx.translate(0, -4.8);
    ctx.rotate(-0.08);
    ctx.strokeStyle = '#7c512c';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(10, 0);
    ctx.stroke();
    ctx.fillStyle = '#c89b4e';
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.lineTo(-14.6, -2.6);
    ctx.lineTo(-13.8, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Hogwarts cloak
    ctx.fillStyle = '#222633';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(-4.4, -4.4);
    ctx.lineTo(4.4, -4.4);
    ctx.lineTo(3.2, -13.8);
    ctx.lineTo(-3.2, -13.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gryffindor crimson & gold scarf fluttering behind
    ctx.fillStyle = '#a3242e';
    ctx.fillRect(-3.6, -14.7, 7.2, 2.2);
    ctx.fillStyle = '#f2be3d';
    ctx.fillRect(-2.4, -14.7, 1.3, 2.2);
    ctx.fillRect(1.1, -14.7, 1.3, 2.2);
    var scarfFlutter = Math.sin(t * 7) * 1.1;
    ctx.fillStyle = '#a3242e';
    ctx.beginPath();
    ctx.moveTo(-3.6, -14.2);
    ctx.lineTo(-9.2, -12.8 + scarfFlutter);
    ctx.lineTo(-8.8, -10.8 + scarfFlutter);
    ctx.lineTo(-3.4, -12.5);
    ctx.closePath();
    ctx.fill();

    // Raised wand arm + wooden wand + golden tip spark
    ctx.strokeStyle = '#222633';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(2.8, -12.8);
    ctx.lineTo(7.2, -15.2);
    ctx.stroke();

    ctx.strokeStyle = '#8b5e34';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(7.2, -15.2);
    ctx.lineTo(11.4, -17.6);
    ctx.stroke();

    var glow = 0.65 + 0.35 * Math.sin(t * 6);
    ctx.fillStyle = 'rgba(245, 190, 48, ' + glow.toFixed(2) + ')';
    ctx.beginPath();
    ctx.arc(11.4, -17.6, 2.1, 0, Math.PI * 2);
    ctx.fill();

    // Hair silhouette + face + tousled bangs + lightning scar + round glasses
    ctx.fillStyle = '#3f2b22';
    ctx.beginPath();
    ctx.arc(-0.2, -18.6, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f5d6c1';
    ctx.beginPath();
    ctx.arc(0.2, -17.6, 3.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3f2b22';
    ctx.beginPath();
    ctx.moveTo(-3.8, -18.0);
    ctx.lineTo(-4.3, -20.6);
    ctx.lineTo(-2.5, -21.3);
    ctx.lineTo(-1.7, -23.0);
    ctx.lineTo(0.3, -21.6);
    ctx.lineTo(2.0, -22.8);
    ctx.lineTo(3.7, -20.6);
    ctx.lineTo(3.9, -18.3);
    ctx.lineTo(2.5, -19.0);
    ctx.lineTo(1.2, -18.1);
    ctx.lineTo(0.2, -19.1);
    ctx.lineTo(-1.2, -18.0);
    ctx.lineTo(-2.3, -18.9);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#d93848';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(0.4, -19.5); ctx.lineTo(1.0, -18.9); ctx.lineTo(0.5, -18.4);
    ctx.stroke();

    ctx.strokeStyle = '#111111';
    ctx.fillStyle = 'rgba(210, 240, 255, 0.35)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(-0.7, -17.2, 1.1, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(1.7, -17.2, 1.1, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0.4, -17.2); ctx.lineTo(0.6, -17.2);
    ctx.stroke();

    ctx.restore();
  }

  function loop(now) {
    if (lastTime === null) lastTime = now;
    var dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;

    if (!document.hidden) {
      elapsed += dt;
      ctx.clearRect(0, 0, cw, ch);

      // Gentle left-to-right swooping arc across the top of the box
      var speed = hovering ? 1.15 : 0.78;
      var phase = elapsed * speed;
      var margin = 24;
      var midX = cw * 0.5;
      var ampX = Math.max(20, midX - margin);
      var x = midX + ampX * Math.sin(phase);
      var vx = ampX * speed * Math.cos(phase);
      var dir = vx >= 0 ? 1 : -1;
      var baseFlyY = hovering ? 24 : 33;
      var y = baseFlyY + Math.sin(phase * 2.0) * 5.5;
      var pitch = (hovering ? 0.04 : 0.06) * Math.sin(phase * 2.0) * dir;

      if (Math.random() < (hovering ? 0.45 : 0.25)) {
        sparks.push({
          x: x - dir * 10,
          y: y - 5 + (Math.random() - 0.5) * 4,
          vx: -dir * (10 + Math.random() * 14),
          vy: (Math.random() - 0.5) * 8,
          life: 0,
          maxLife: 0.55
        });
      }

      for (var i = sparks.length - 1; i >= 0; i--) {
        var sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        var p = sp.life / sp.maxLife;
        ctx.save();
        ctx.globalAlpha = 0.85 * (1 - p);
        ctx.fillStyle = p < 0.5 ? '#f5be30' : '#a3242e';
        ctx.beginPath();
        ctx.arc(sp.x + sp.vx * sp.life, sp.y + sp.vy * sp.life, 1.5 * (1 - p * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawHarryOnBroom(x, y, elapsed, dir, pitch);
    }
    window.requestAnimationFrame(loop);
  }

  window.requestAnimationFrame(loop);
};
