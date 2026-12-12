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
});
