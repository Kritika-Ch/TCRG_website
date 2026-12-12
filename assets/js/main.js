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
    var perchX = 520;
    var perchY = 26;
    var flakes = [];

    function resize() {
      var rect = header.getBoundingClientRect();
      var topBar = header.querySelector('.header-top');
      var topRect = topBar ? topBar.getBoundingClientRect() : null;
      var titleEl = header.querySelector('.brand-title');
      var titleRect = titleEl ? titleEl.getBoundingClientRect() : null;
      var logoEl = header.querySelector('.brand-logo-img');
      var logoRect = logoEl ? logoEl.getBoundingClientRect() : null;
      var dpr = window.devicePixelRatio || 1;
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      groundY = topRect ? Math.round(topRect.bottom - rect.top) : Math.max(40, height - 48);
      if (titleRect && width >= 680) {
        perchX = Math.round(titleRect.right - rect.left) - 12;
        perchY = Math.round(titleRect.top - rect.top) + 4;
      } else if (logoRect) {
        perchX = Math.round(logoRect.right - rect.left) - 10;
        perchY = Math.round(logoRect.top - rect.top) + 4;
      } else {
        perchX = 140;
        perchY = 24;
      }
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

    // Complete story cycle: Snowman delivers closed-loop eIF4F-mRNA -> 60S locks & translates peptide ->
    // Sun melts snowman -> Peptide flies & perches on group title/logo -> Sunset & fresh snow reset
    var sm = {
      phase: 'walk',
      timer: 0,
      walkDur: 4.8,
      initiateDur: 2.2,
      sunMeltDur: 4.2,
      flySunsetDur: 3.6,
      snowQuietDur: 2.8,
      walkPhase: 0,
      hasPerchedProtein: false,
      perchedFade: 0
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

    // Closed-loop eIF4F-mRNA complex (Pab1, angled 4G scaffold, 4A/4B, 4E + steady curved mRNA loop)
    function drawEIF4FComplex(cx, cy, scale, alpha, tilt) {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.rotate(tilt || 0);
      ctx.scale(scale, scale);

      // Steady curved mRNA loop from Pab1 -> 4E
      ctx.strokeStyle = '#99b8ff';
      ctx.lineWidth = 1.45;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -9.5);
      ctx.bezierCurveTo(-11, -5, -10.5, 4, -4.5, 8.5);
      ctx.bezierCurveTo(-1, 11.5, 4.5, 10.5, 4.5, 6.5);
      ctx.stroke();

      // Diagonal eIF4G scaffold
      ctx.save();
      ctx.rotate(-0.62);
      ctx.fillStyle = '#efd2e4';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.3, 10.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Pab1 pill holding poly(A) loop
      ctx.fillStyle = '#b8f2ee';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(-7.5, -11.5, 6.2, 3.6, 1.5) : ctx.rect(-7.5, -11.5, 6.2, 3.6);
      ctx.fill();
      ctx.stroke();

      // 4A + 4B
      ctx.fillStyle = '#b4effc';
      ctx.beginPath();
      ctx.ellipse(0.6, 3.5, 2.8, 3.8, 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#c4ecb0';
      ctx.beginPath();
      ctx.ellipse(-2.8, 1.2, 1.9, 2.6, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // 4E cap-binding crescent + 5' cap bead
      ctx.fillStyle = '#f2c89b';
      ctx.beginPath();
      ctx.arc(5.0, 6.5, 2.5, -0.6, Math.PI + 0.5);
      ctx.fill();
      ctx.fillStyle = '#e05864';
      ctx.beginPath();
      ctx.arc(4.8, 6.2, 1.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // Waiting 40S + 60S ribosome (60S hovers higher when open, lowers smoothly on initiation)
    function drawStoryRibosome(cx, baseY, scale, join60S, glowAmt) {
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(scale, scale);

      if (glowAmt > 0.01) {
        var aura = ctx.createRadialGradient(0, -10, 2, 0, -10, 23);
        aura.addColorStop(0, 'rgba(255, 222, 130, ' + (0.36 * glowAmt).toFixed(2) + ')');
        aura.addColorStop(1, 'rgba(255, 222, 130, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -10, 23, 0, Math.PI * 2);
        ctx.fill();
      }

      // 40S small subunit
      ctx.fillStyle = '#e4c270';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.lineWidth = 0.72;
      ctx.beginPath();
      ctx.ellipse(0, -3.5, 7.8, 3.4, 0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 60S large subunit lowers on join60S -> 1
      var lift60S = (1 - join60S) * 6.5;
      ctx.fillStyle = '#5ba4b8';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 0.78;
      ctx.beginPath();
      ctx.ellipse(0.4, -11.0 - lift60S, 9.6, 5.7, -0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(220, 246, 252, 0.36)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(-1.2, -11.7 - lift60S, 5.6, Math.PI * 1.1, Math.PI * 1.65);
      ctx.stroke();

      ctx.restore();
    }

    // Growing peptide bead chain attached to ribosome
    function drawPeptideGrowing(cx, baseY, growP, alpha) {
      if (growP <= 0.02 || alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      var maxBeads = 5;
      var count = Math.ceil(growP * maxBeads);
      for (var i = 0; i < count; i++) {
        var beadP = Math.min(1, Math.max(0, (growP * maxBeads - i)));
        var bx = cx + Math.sin(i * 1.1) * 2.8;
        var by = baseY - 22 - i * 4.2;
        ctx.beginPath();
        ctx.arc(bx, by, 1.8 * beadP, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#ffd875' : '#f298a2';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 0.45;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Completed folded/draped protein bead chain flying to & perching on the group title / logo!
    function drawFoldedProtein(cx, cy, timeSec, alpha, scale) {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.scale(scale || 1, scale || 1);

      var glow = 0.32 + 0.18 * Math.sin(timeSec * 3.0);
      var halo = ctx.createRadialGradient(0, 0, 1, 0, 0, 13);
      halo.addColorStop(0, 'rgba(255, 218, 122, ' + glow.toFixed(2) + ')');
      halo.addColorStop(1, 'rgba(255, 218, 122, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();

      // Tiny folded 5-bead protein chain draped cleanly
      var pts = [[-5.5, 1.2], [-2.5, -2.0], [0.8, 0.5], [3.6, -2.4], [6.4, 1.0]];
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();

      for (var j = 0; j < pts.length; j++) {
        ctx.beginPath();
        ctx.arc(pts[j][0], pts[j][1], 1.85, 0, Math.PI * 2);
        ctx.fillStyle = j % 2 === 0 ? '#ffd875' : '#f298a2';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 0.45;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawTinySnowman(x, baseY, progressWalk, tilt, bob, melt, alpha, waveAmt, snowCover, handCallback) {
      if (alpha <= 0.01) return;
      var em = melt * melt * (3 - 2 * melt);

      ctx.save();
      ctx.globalAlpha = alpha;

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

      var handX = x - 9.4;
      var handY = (y2 - 2.6) * (1 - em) + (baseY - 4.4) * em;
      if (em < 0.75) {
        var armAlpha = 1 - em / 0.75;
        var waveY = waveAmt ? Math.sin(waveAmt) * 2.5 : 0;
        var armWave = Math.sin(progressWalk) * 1.2 * (1 - em);
        ctx.strokeStyle = 'rgba(205, 185, 165, ' + (0.88 * armAlpha).toFixed(2) + ')';
        ctx.lineWidth = 1.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (waveAmt) {
          ctx.moveTo(x - 3.2, y2 - 0.5);
          ctx.lineTo(x - 7.5, y2 - 5.2 + waveY);
        } else {
          ctx.moveTo(x - 3.2, y2 - 0.5);
          ctx.lineTo(handX + 1.5, handY + 1.2);
        }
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

      var hatTip = waveAmt ? Math.max(0, Math.sin(waveAmt)) * 2.2 : 0;
      var hatY = y3 - 2.9 * (1 - em * 0.8) + em * 0.5 - hatTip;
      ctx.save();
      ctx.translate(x + em * 1.6, hatY);
      ctx.rotate(em * 0.42 - hatTip * 0.08);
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

      if (snowCover > 0.01) {
        ctx.beginPath();
        ctx.ellipse(x, baseY - 1.4, 16 * snowCover, 2.4 * snowCover, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.65 * (1 - snowCover * 0.6)).toFixed(2) + ')';
        ctx.fill();
      }

      ctx.restore();

      if (handCallback) {
        handCallback(handX, handY);
      }

      ctx.restore();
    }

    function drawSun(sunAmt, timeSec) {
      if (sunAmt <= 0.01) return;
      var sx = width - 48;
      var sy = 26 - (1 - sunAmt) * 20;

      ctx.save();
      ctx.globalAlpha = sunAmt;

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
        var riboX = stopX - 32;
        var riboScale = 1.34;
        var cleftY = groundY - 8.5;

        var join60S = 0;
        var glowAmt = 0;
        var pepGrow = 0;
        var pepAlpha = 0;

        if (sm.phase === 'walk') {
          snowAmt = 1;
          sunAmt = 0;
          join60S = 0;
        } else if (sm.phase === 'initiate') {
          var pi = Math.min(1, sm.timer / sm.initiateDur);
          join60S = Math.min(1, Math.max(0, (pi - 0.25) / 0.55));
          glowAmt = join60S;
          pepGrow = Math.max(0, (pi - 0.6) / 0.4) * 0.35;
          pepAlpha = pepGrow > 0 ? 1 : 0;
          sunAmt = Math.max(0, (pi - 0.5) / 0.5) * 0.45;
          snowAmt = 1 - sunAmt * 0.7;
        } else if (sm.phase === 'sunMelt') {
          var pm = Math.min(1, sm.timer / sm.sunMeltDur);
          sunAmt = 0.45 + Math.min(1, pm * 2.2) * 0.55;
          snowAmt = Math.max(0, 0.3 - pm * 1.2);
          join60S = 1;
          glowAmt = 0.75 + 0.25 * Math.sin(now / 260);
          pepGrow = 0.35 + pm * 0.65;
          pepAlpha = 1;
        } else if (sm.phase === 'flySunset') {
          var ps = Math.min(1, sm.timer / sm.flySunsetDur);
          sunAmt = Math.max(0, 1 - ps * 1.15);
          snowAmt = Math.min(1, Math.max(0, (ps - 0.25) / 0.75));
          join60S = 1 - Math.min(1, Math.max(0, (ps - 0.45) / 0.45));
          glowAmt = Math.max(0, 1 - ps * 1.4);
        } else if (sm.phase === 'snowQuiet') {
          sunAmt = 0;
          snowAmt = 1;
          join60S = 0;
        }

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

        // Permanent ribosome + growing polypeptide during active translation
        drawStoryRibosome(riboX, groundY, riboScale, join60S, glowAmt);
        drawPeptideGrowing(riboX, groundY, pepGrow, pepAlpha);

        // If a previous cycle already perched a protein on the title/logo, keep it softly gleaming!
        if (sm.hasPerchedProtein && sm.perchedFade > 0.01) {
          if (sm.phase === 'sunMelt' && sm.timer > 2.5) {
            sm.perchedFade = Math.max(0, sm.perchedFade - dt * 0.8);
          }
          drawFoldedProtein(perchX, perchY, now / 1000, sm.perchedFade, 1);
        }

        if (sm.phase === 'walk') {
          var p = Math.min(1, sm.timer / sm.walkDur);
          var easedP = p < 0.82 ? p / 0.82 * 0.88 : 0.88 + 0.12 * (1 - Math.pow(1 - (p - 0.82) / 0.18, 2));
          sm.walkPhase += dt * 7.2;
          var strideFade = p > 0.85 ? (1 - p) / 0.15 : 1;
          var bob = Math.abs(Math.sin(sm.walkPhase)) * 1.4 * strideFade;
          var tilt = Math.sin(sm.walkPhase) * 0.08 * strideFade;
          drawTinySnowman(startX + (stopX - startX) * easedP, groundY, sm.walkPhase, tilt, bob, 0, 1, 0, 0, function (hx, hy) {
            drawEIF4FComplex(hx - 4, hy - 2, 0.95, 1, -0.05);
          });

          if (p >= 1) {
            sm.phase = 'initiate';
            sm.timer = 0;
          }
        } else if (sm.phase === 'initiate') {
          var pIn = Math.min(1, sm.timer / sm.initiateDur);
          var handOff = Math.min(1, pIn * 1.7);
          drawTinySnowman(stopX, groundY, 0, -0.04 * (1 - handOff), 0, 0, 1, pIn > 0.55 ? (pIn - 0.55) * 14 : 0, 0, function (hx, hy) {
            var mx = (hx - 4) + (riboX - (hx - 4)) * handOff;
            var my = (hy - 2) + (cleftY - (hy - 2)) * handOff;
            drawEIF4FComplex(mx, my, 0.95 - 0.1 * handOff, 1, -0.05 * (1 - handOff));
          });

          if (pIn >= 1) {
            sm.phase = 'sunMelt';
            sm.timer = 0;
          }
        } else if (sm.phase === 'sunMelt') {
          var pMelt = Math.min(1, sm.timer / sm.sunMeltDur);
          drawEIF4FComplex(riboX, cleftY, 0.85, 1, 0);
          drawTinySnowman(stopX, groundY, 0, 0, 0, pMelt, 1, pMelt < 0.28 ? 6 + pMelt * 25 : 0, 0, null);

          if (pMelt >= 1) {
            sm.phase = 'flySunset';
            sm.timer = 0;
          }
        } else if (sm.phase === 'flySunset') {
          var pS = Math.min(1, sm.timer / sm.flySunsetDur);
          var fadeMRNA = Math.max(0, 1 - Math.max(0, (pS - 0.3) / 0.5));
          var fadePuddle = Math.max(0, 1 - Math.max(0, (pS - 0.45) / 0.55));
          drawEIF4FComplex(riboX, cleftY, 0.85, fadeMRNA, 0);
          drawTinySnowman(stopX, groundY, 0, 0, 0, 1, fadePuddle, 0, Math.min(1, pS * 1.4), null);

          // Finished folded protein flies smoothly in a parabolic arc to perch on group title / logo!
          var flyT = Math.min(1, pS / 0.72);
          var eFly = flyT < 0.5 ? 2 * flyT * flyT : 1 - Math.pow(-2 * flyT + 2, 2) / 2;
          var px = riboX + (perchX - riboX) * eFly;
          var py = (groundY - 30) + (perchY - (groundY - 30)) * eFly - Math.sin(flyT * Math.PI) * 16;
          drawFoldedProtein(px, py, now / 1000, 1, 1);

          if (pS >= 1) {
            sm.hasPerchedProtein = true;
            sm.perchedFade = 1;
            sm.phase = 'snowQuiet';
            sm.timer = 0;
          }
        } else if (sm.phase === 'snowQuiet') {
          if (sm.timer >= sm.snowQuietDur) {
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

  // ---------- Option 4: Cursor Gentle Drift Molecular Background Across All Pages ----------
  (function initMarginMolecularDrift() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function loadSprite(src) {
      var im = new Image();
      im.src = src;
      return im;
    }

    var spriteList = [
      loadSprite('assets/images/logo-parts/margin-trna-ink.png'),         // 0: tRNA
      loadSprite('assets/images/logo-parts/margin-trna-oxblood.png'),     // 1
      loadSprite('assets/images/logo-parts/margin-ribosome-ink.png'),     // 2: 80S Ribosome
      loadSprite('assets/images/logo-parts/margin-ribosome-oxblood.png'), // 3
      loadSprite('assets/images/logo-parts/margin-polysome-ink.png'),     // 4: Polysome peaks
      loadSprite('assets/images/logo-parts/margin-polysome-oxblood.png'), // 5
      loadSprite('assets/images/logo-parts/margin-if1-ink.png'),          // 6: IF1
      loadSprite('assets/images/logo-parts/margin-if1-oxblood.png'),      // 7
      loadSprite('assets/images/logo-parts/margin-aif1a-ink.png'),        // 8: aIF1A
      loadSprite('assets/images/logo-parts/margin-aif1a-oxblood.png'),    // 9
      loadSprite('assets/images/logo-parts/margin-aif2-ink.png'),         // 10: aIF2 heterotrimer
      loadSprite('assets/images/logo-parts/margin-aif2-oxblood.png'),     // 11
      loadSprite('assets/images/logo-parts/margin-sub30s-ink.png'),       // 12: 30S/40S subunit
      loadSprite('assets/images/logo-parts/margin-sub30s-oxblood.png')    // 13
    ];

    var bgCanvas = document.createElement('canvas');
    bgCanvas.setAttribute('aria-hidden', 'true');
    bgCanvas.style.position = 'fixed';
    bgCanvas.style.top = '0';
    bgCanvas.style.left = '0';
    bgCanvas.style.width = '100%';
    bgCanvas.style.height = '100%';
    bgCanvas.style.pointerEvents = 'none';
    bgCanvas.style.zIndex = '1';
    document.body.insertBefore(bgCanvas, document.body.firstChild);

    var bgCtx = bgCanvas.getContext('2d');
    if (!bgCtx) return;

    var w = 0;
    var h = 0;
    var mouse = { x: -9999, y: -9999 };
    window.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', function () {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function resizeBg() {
      var dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      bgCanvas.width = Math.floor(w * dpr);
      bgCanvas.height = Math.floor(h * dpr);
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeBg();
    window.addEventListener('resize', resizeBg);

    function drawSprite(img, cx, cy, targetH, rot, alpha) {
      if (!img || !img.complete || !img.naturalWidth || alpha <= 0.004) return;
      var tw = (img.naturalWidth / img.naturalHeight) * targetH;
      bgCtx.save();
      bgCtx.globalAlpha = alpha;
      bgCtx.translate(cx, cy);
      bgCtx.rotate(rot);
      bgCtx.drawImage(img, -tw / 2, -targetH / 2, tw, targetH);
      bgCtx.restore();
    }

    // Scattered document-height molecular models across outer white gutters
    var driftPool = [
      { sp: 1,  side: 'left',  gx: 0.36, dy: 210,  spd: 0.16, sz: 74, rot: -0.10, al: 0.15, ph: 0.2 },
      { sp: 10, side: 'right', gx: 0.42, dy: 250,  spd: 0.20, sz: 84, rot:  0.10, al: 0.15, ph: 1.1 },
      { sp: 7,  side: 'left',  gx: 0.70, dy: 400,  spd: 0.12, sz: 54, rot:  0.16, al: 0.14, ph: 2.0 },
      { sp: 12, side: 'right', gx: 0.70, dy: 440,  spd: 0.24, sz: 62, rot: -0.06, al: 0.14, ph: 0.7 },
      { sp: 13, side: 'left',  gx: 0.32, dy: 630,  spd: 0.18, sz: 64, rot:  0.08, al: 0.15, ph: 1.8 },
      { sp: 3,  side: 'right', gx: 0.36, dy: 680,  spd: 0.22, sz: 88, rot:  0.09, al: 0.15, ph: 2.6 },
      { sp: 8,  side: 'left',  gx: 0.64, dy: 840,  spd: 0.15, sz: 52, rot: -0.14, al: 0.14, ph: 0.9 },
      { sp: 5,  side: 'right', gx: 0.66, dy: 890,  spd: 0.19, sz: 44, rot:  0.04, al: 0.15, ph: 1.5 },
      { sp: 0,  side: 'left',  gx: 0.34, dy: 1060, spd: 0.21, sz: 72, rot:  0.12, al: 0.14, ph: 2.3 },
      { sp: 9,  side: 'right', gx: 0.40, dy: 1110, spd: 0.14, sz: 54, rot:  0.12, al: 0.15, ph: 0.4 },
      { sp: 11, side: 'left',  gx: 0.66, dy: 1290, spd: 0.17, sz: 80, rot: -0.10, al: 0.15, ph: 1.3 },
      { sp: 2,  side: 'right', gx: 0.60, dy: 1340, spd: 0.23, sz: 84, rot: -0.08, al: 0.14, ph: 2.8 },
      { sp: 4,  side: 'left',  gx: 0.42, dy: 1510, spd: 0.20, sz: 44, rot: -0.04, al: 0.14, ph: 0.6 },
      { sp: 6,  side: 'right', gx: 0.38, dy: 1560, spd: 0.16, sz: 54, rot:  0.14, al: 0.14, ph: 1.9 },
      { sp: 1,  side: 'left',  gx: 0.35, dy: 1760, spd: 0.22, sz: 68, rot: -0.12, al: 0.14, ph: 2.4 },
      { sp: 10, side: 'right', gx: 0.46, dy: 1810, spd: 0.18, sz: 80, rot:  0.08, al: 0.14, ph: 1.0 }
    ];

    var repel = driftPool.map(function () { return { dx: 0, dy: 0, boost: 0 }; });
    var t = 0;
    var last = null;

    function bgTick(now) {
      if (last === null) last = now;
      var dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      if (!document.hidden) {
        t += dt;
        bgCtx.clearRect(0, 0, w, h);

        var hostBox = document.querySelector('.content .container') || document.querySelector('.section');
        var cRect = hostBox ? hostBox.getBoundingClientRect() : { left: Math.max(0, (w - 960) / 2), right: Math.min(w, (w + 960) / 2) };
        var leftW = cRect.left;
        var rightX = cRect.right;
        var rightW = w - rightX;
        var scrollY = window.scrollY || window.pageYOffset || 0;

        if (leftW >= 42 || rightW >= 42) {
          driftPool.forEach(function (d, idx) {
            var cx;
            if (d.side === 'left') {
              if (leftW < 42) return;
              cx = Math.max(30, leftW * d.gx);
            } else {
              if (rightW < 42) return;
              cx = rightX + Math.min(rightW - 30, rightW * d.gx);
            }

            var sy = d.dy - scrollY * (1 - d.spd) + Math.sin(t * 0.65 + d.ph) * 9;
            var rp = repel[idx];
            var distX = cx - mouse.x;
            var distY = sy - mouse.y;
            var dist = Math.sqrt(distX * distX + distY * distY);
            var tx = 0, ty = 0, tb = 0;
            if (dist < 135 && dist > 1) {
              var s = 1 - dist / 135;
              tx = (distX / dist) * 22 * s;
              ty = (distY / dist) * 22 * s;
              tb = 0.15 * s;
            }
            rp.dx += (tx - rp.dx) * Math.min(1, dt * 6);
            rp.dy += (ty - rp.dy) * Math.min(1, dt * 6);
            rp.boost += (tb - rp.boost) * Math.min(1, dt * 6);
            cx += rp.dx;
            sy += rp.dy;

            if (sy > -100 && sy < h + 100) {
              var rot = d.rot + Math.sin(t * 0.35 + d.ph) * 0.05 + scrollY * 0.0002;
              drawSprite(spriteList[d.sp], cx, sy, d.sz, rot, d.al + rp.boost);
            }
          });
        }
      }
      window.requestAnimationFrame(bgTick);
    }

    window.requestAnimationFrame(bgTick);
  })();
});
