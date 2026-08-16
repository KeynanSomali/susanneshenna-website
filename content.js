/* Susanne's Henna – content.js
   Laedt content/site.json und fuellt damit die im CMS pflegbaren Inhalte.

   Wichtig: Das HTML enthaelt bereits alle Inhalte. Dieses Script ueberschreibt
   sie nur. Kann die JSON-Datei nicht geladen werden (z. B. beim Oeffnen per
   file:// oder bei einem Netzwerkfehler), bleibt der HTML-Inhalt stehen –
   die Seite ist also nie leer.

   Alle Werte werden ueber textContent gesetzt, niemals ueber innerHTML.
   Aus der JSON-Datei kann daher kein HTML oder Script eingeschleust werden. */
(function () {
  'use strict';

  var FILE = 'content/site.json';

  /* ---------------- Hilfsfunktionen ---------------- */

  function isText(v) {
    return typeof v === 'string' && v.trim() !== '';
  }

  function get(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur === null || cur === undefined) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function setText(el, val) {
    if (el && isText(val)) el.textContent = val;
  }

  function each(sel, fn, root) {
    var list = (root || document).querySelectorAll(sel);
    Array.prototype.forEach.call(list, fn);
  }

  /* ---------------- Kontaktdaten ----------------
     Eine einzige Quelle: aendert die Kundin die Nummer, werden sichtbarer
     Text, tel:-Link und alle WhatsApp-Links gemeinsam neu gesetzt. */

  function telHref(c) {
    var v = String(c.phoneInternational || '').replace(/[\s()\-]/g, '');
    return v ? 'tel:' + v : null;
  }

  function waHref(c) {
    var digits = String(c.phoneInternational || '').replace(/[^0-9]/g, '');
    if (!digits) return null;
    var msg = c.whatsappMessage;
    return 'https://wa.me/' + digits +
           (isText(msg) ? '?text=' + encodeURIComponent(msg) : '');
  }

  function applyContact(c) {
    if (!c) return;

    var tel = telHref(c);
    if (tel) each('a[href^="tel:"]', function (a) { a.setAttribute('href', tel); });

    var wa = waHref(c);
    if (wa) each('a[href*="wa.me"]', function (a) { a.setAttribute('href', wa); });

    if (isText(c.email)) {
      each('a[href^="mailto:"]', function (a) {
        var q = (a.getAttribute('href') || '').split('?')[1];
        a.setAttribute('href', 'mailto:' + c.email + (q ? '?' + q : ''));
      });
      if (window.SusannesHenna && window.SusannesHenna.setEmail) {
        window.SusannesHenna.setEmail(c.email);
      }
    }

    if (isText(c.instagramUrl)) {
      each('a[href*="instagram.com"]', function (a) {
        a.setAttribute('href', c.instagramUrl);
      });
    }
  }

  /* ---------------- Hero-Medium ---------------- */

  function applyHeroMedia(hero) {
    if (!hero) return;
    var video = document.getElementById('heroVideo');
    if (!video) return;

    if (isText(hero.poster)) video.setAttribute('poster', hero.poster);

    var source = video.querySelector('source');
    if (source && isText(hero.video) && source.getAttribute('src') !== hero.video) {
      source.setAttribute('src', hero.video);
      video.load();
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  /* ---------------- Kurzinfos neben dem Video ---------------- */

  function applyHeroFacts(facts) {
    if (!Array.isArray(facts)) return;
    each('[data-cms-fact]', function (span) {
      var i = parseInt(span.getAttribute('data-cms-fact'), 10);
      var f = facts[i];
      if (!f) return;
      var strong = span.querySelector('strong');
      if (!strong) return;
      setText(strong, f.title);
      // Alles nach dem <strong> durch den neuen Text ersetzen
      while (strong.nextSibling) span.removeChild(strong.nextSibling);
      if (isText(f.text)) span.appendChild(document.createTextNode(f.text));
    });
  }

  /* ---------------- Absaetze (Ueber mich) ---------------- */

  function applyParagraphs(container, list) {
    if (!container || !Array.isArray(list) || !list.length) return;
    var texts = list.filter(isText);
    if (!texts.length) return;

    each('p', function (p) {
      if (!p.classList.contains('eyebrow')) p.parentNode.removeChild(p);
    }, container);

    texts.forEach(function (t) {
      var p = document.createElement('p');
      p.textContent = t;
      container.appendChild(p);
    });
  }

  /* ---------------- Preise ---------------- */

  function applyPrices(grid, items) {
    if (!grid || !Array.isArray(items) || !items.length) return;

    grid.innerHTML = '';
    items.forEach(function (it) {
      var card = document.createElement('div');
      card.className = 'price-card';

      var left = document.createElement('div');
      var h3 = document.createElement('h3');
      h3.textContent = it.title || '';
      var desc = document.createElement('p');
      desc.className = 'desc';
      desc.textContent = it.description || '';
      left.appendChild(h3);
      left.appendChild(desc);

      var amount = document.createElement('div');
      amount.className = 'amount';
      amount.textContent = it.amount || '';

      card.appendChild(left);
      card.appendChild(amount);
      grid.appendChild(card);
    });
  }

  /* ---------------- Einfache Textfelder ueber data-cms ---------------- */

  function applyTextFields(data) {
    each('[data-cms]', function (el) {
      setText(el, get(data, el.getAttribute('data-cms')));
    });
    each('[data-cms-src]', function (el) {
      var v = get(data, el.getAttribute('data-cms-src'));
      if (isText(v)) el.setAttribute('src', v);
    });
    each('[data-cms-alt]', function (el) {
      var v = get(data, el.getAttribute('data-cms-alt'));
      if (isText(v)) el.setAttribute('alt', v);
    });
  }

  /* ---------------- Alles anwenden ---------------- */

  function apply(data) {
    if (!data || typeof data !== 'object') return;

    applyTextFields(data);
    applyContact(data.contact);
    applyHeroMedia(data.hero);
    applyHeroFacts(data.heroFacts);
    applyParagraphs(
      document.querySelector('[data-cms-paragraphs="about.paragraphs"]'),
      get(data, 'about.paragraphs')
    );
    applyPrices(
      document.querySelector('[data-cms-list="prices.items"]'),
      get(data, 'prices.items')
    );

    if (window.SusannesHenna && window.SusannesHenna.setGallery) {
      window.SusannesHenna.setGallery(data.gallery);
    }
  }

  /* ---------------- Laden ---------------- */

  function load() {
    if (!window.fetch) return;
    fetch(FILE, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(apply)
      .catch(function () {
        /* Bewusst still: die Inhalte aus dem HTML bleiben stehen. */
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();
