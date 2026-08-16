/* Susanne's Henna – script.js
   Vanilla JS, keine Abhängigkeiten. Läuft direkt über file://. */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Hero-Video: bei reduzierter Bewegung nur das Posterbild zeigen
     ------------------------------------------------------------------ */
  var heroVideo = document.getElementById('heroVideo');
  if (heroVideo && reducedMotion) {
    var poster = document.createElement('img');
    poster.src = heroVideo.getAttribute('poster');
    poster.alt = 'Henna-Design von Susanne';
    heroVideo.parentNode.replaceChild(poster, heroVideo);
  } else if (heroVideo) {
    heroVideo.muted = true;
    var playAttempt = heroVideo.play();
    if (playAttempt && playAttempt.catch) playAttempt.catch(function () {});
  }

  /* ------------------------------------------------------------------
     Mobiles Menü
     ------------------------------------------------------------------ */
  var navToggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Menü schliessen' : 'Menü öffnen');
    });
    mobileMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------
     Galerie-Slider + Lightbox
     ------------------------------------------------------------------ */
  /* Fallback-Galerie. Wird von content.js aus content/site.json ersetzt,
     sobald die Datei geladen ist. Bleibt stehen, wenn das fehlschlaegt. */
  var GALLERY = [
    { src: 'assets/images/henna-1.jpeg',  alt: 'Kleines florales Henna-Design auf dem Handrücken' },
    { src: 'assets/images/henna-2.jpeg',  alt: 'Filigranes Mandala-Henna auf Hand und Unterarm' },
    { src: 'assets/images/henna-8.jpeg',  alt: 'Aufwändiges Braut-Henna auf beiden Armen' },
    { src: 'assets/images/henna-5.jpeg',  alt: 'Braut-Henna an Händen und Füssen', pos: '50% 40%' },
    { src: 'assets/images/henna-7.jpeg',  alt: 'Viele Hände mit Henna-Designs im Kreis bei einem Gruppenanlass' },
    { src: 'assets/images/henna-9.jpeg',  alt: 'Babybauch-Henna mit grossem Mandala', pos: '50% 45%' },
    { src: 'assets/images/henna-10.jpeg', alt: 'Babybauch-Henna mit Lebensbaum-Motiv', pos: '50% 45%' },
    { src: 'assets/images/henna-6.jpeg',  alt: 'Mehrere Hände mit frischem Henna nebeneinander' },
    { src: 'assets/images/henna-3.jpeg',  alt: 'Henna-Design mit farbigen Akzenten' },
    { src: 'assets/images/henna-4.jpeg',  alt: 'Florales Henna-Design auf der Schulter' }
  ];

  var track = document.getElementById('galleryTrack');
  var dotsWrap = document.getElementById('galleryDots');
  var galIndex = 0;
  var perView = 3;

  function getPerView() {
    var w = window.innerWidth || 1200;
    return w >= 992 ? 3 : (w >= 640 ? 2 : 1);
  }

  function galMax() {
    return Math.max(0, GALLERY.length - perView);
  }

  function buildGallery() {
    if (!track) return;
    GALLERY.forEach(function (g, i) {
      var item = document.createElement('div');
      item.className = 'gallery-item';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Bild vergrössern: ' + g.alt);
      var img = document.createElement('img');
      img.src = g.src;
      img.alt = g.alt;
      img.loading = 'lazy';
      if (g.pos) img.style.objectPosition = g.pos;
      btn.appendChild(img);
      btn.addEventListener('click', function () { openLightbox(i); });
      item.appendChild(btn);
      track.appendChild(item);
    });
  }

  function updateGallery() {
    if (!track) return;
    perView = getPerView();
    var max = galMax();
    if (galIndex > max) galIndex = max;
    track.style.setProperty('--per-view', perView);
    var pct = galIndex * (100 / perView);
    track.style.transform = 'translateX(-' + pct + '%)';
    renderDots(max);
  }

  function renderDots(max) {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (var i = 0; i <= max; i++) {
      (function (i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Zu Bildgruppe ' + (i + 1));
        dot.setAttribute('aria-current', galIndex === i ? 'true' : 'false');
        dot.addEventListener('click', function () { galIndex = i; updateGallery(); });
        dotsWrap.appendChild(dot);
      })(i);
    }
  }

  function galStep(dir) {
    var max = galMax();
    galIndex += dir;
    if (galIndex > max) galIndex = 0;
    if (galIndex < 0) galIndex = max;
    updateGallery();
  }

  var galPrev = document.getElementById('galPrev');
  var galNext = document.getElementById('galNext');
  if (galPrev) galPrev.addEventListener('click', function () { galStep(-1); });
  if (galNext) galNext.addEventListener('click', function () { galStep(1); });

  /* Wischen auf Touch-Geräten */
  var touchX = null;
  if (track) {
    track.addEventListener('touchstart', function (e) {
      touchX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) galStep(dx < 0 ? 1 : -1);
      touchX = null;
    }, { passive: true });
  }

  window.addEventListener('resize', updateGallery, { passive: true });

  buildGallery();
  updateGallery();

  /* Schnittstelle fuer content.js: Galerie aus dem CMS neu aufbauen.
     Slider, Wischen, Punkte und Lightbox arbeiten danach unveraendert weiter. */
  function setGallery(list) {
    if (!Array.isArray(list)) return;
    var clean = list.filter(function (g) {
      return g && typeof g.src === 'string' && g.src.trim() !== '';
    });
    if (!clean.length) return;
    GALLERY = clean;
    if (track) track.innerHTML = '';
    galIndex = 0;
    buildGallery();
    updateGallery();
  }

  /* Lightbox */
  var lightbox = document.getElementById('lightbox');
  var lightImg = document.getElementById('lightImg');
  var lightClose = document.getElementById('lightClose');
  var lightPrevBtn = document.getElementById('lightPrev');
  var lightNextBtn = document.getElementById('lightNext');
  var lightIdx = null;
  var lastFocus = null;

  function openLightbox(i) {
    lightIdx = i;
    lastFocus = document.activeElement;
    showLightImage();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightClose.focus();
  }

  function showLightImage() {
    var g = GALLERY[lightIdx];
    lightImg.src = g.src;
    lightImg.alt = g.alt;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightIdx = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function lightStep(dir) {
    lightIdx = (lightIdx + dir + GALLERY.length) % GALLERY.length;
    showLightImage();
  }

  if (lightbox) {
    lightClose.addEventListener('click', closeLightbox);
    lightPrevBtn.addEventListener('click', function (e) { e.stopPropagation(); lightStep(-1); });
    lightNextBtn.addEventListener('click', function (e) { e.stopPropagation(); lightStep(1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lightIdx === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightStep(-1);
      if (e.key === 'ArrowRight') lightStep(1);
    });
  }

  /* ------------------------------------------------------------------
     FAQ-Accordion
     ------------------------------------------------------------------ */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var answer = btn.nextElementSibling;
      if (answer) answer.classList.toggle('open', !expanded);
    });
  });

  /* ------------------------------------------------------------------
     E-Mail-Formular: baut eine mailto-Anfrage (kein Server nötig)
     ------------------------------------------------------------------ */
  var CONTACT_EMAIL = 'susannejaamac@gmail.com';

  var mailForm = document.getElementById('mailForm');
  if (mailForm) {
    mailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = mailForm.elements;
      var lines = [
        'Hallo Susanne',
        '',
        'ich möchte gerne einen Henna-Termin anfragen.',
        '',
        'Name: ' + f.name.value,
        f.phone.value ? 'Telefon: ' + f.phone.value : null,
        'Anlass: ' + f.topic.value,
        f.date.value ? 'Wunschtermin: ' + f.date.value : null,
        '',
        f.message.value
      ].filter(function (l) { return l !== null; });
      var mailto = 'mailto:' + CONTACT_EMAIL
        + '?subject=' + encodeURIComponent('Henna-Terminanfrage – ' + f.topic.value)
        + '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = mailto;
    });
  }

  /* ------------------------------------------------------------------
     Sanftes Einblenden beim Scrollen
     ------------------------------------------------------------------ */
  var reveals = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     Oeffentliche Schnittstelle fuer content.js (CMS-Inhalte)
     ------------------------------------------------------------------ */
  window.SusannesHenna = {
    setGallery: setGallery,
    setEmail: function (mail) {
      if (typeof mail === 'string' && mail.trim() !== '') CONTACT_EMAIL = mail;
    }
  };
})();
