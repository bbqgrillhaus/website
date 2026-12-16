// Menü im Kopfbereich auf- und zuklappen
(function () {
  var kopf = document.querySelector('.kopf');
  var toggle = document.querySelector('.nav-knopf');
  var menu = document.querySelector('.nav-schmal');
  var setzen = function (offen) {
    menu.classList.toggle('hidden', !offen);
    kopf.classList.toggle('offen', offen);
    toggle.setAttribute('aria-expanded', String(offen));
    document.body.style.overflow = offen ? 'hidden' : '';
  };
  toggle.addEventListener('click', function () { setzen(menu.classList.contains('hidden')); });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setzen(false); });
  });
  matchMedia('(min-width: 62rem)').addEventListener('change', function () { setzen(false); });

  // "Jetzt Bestellen" schließt bei Klick daneben
  var bestellen = document.querySelector('.bestellen');
  document.addEventListener('click', function (e) {
    if (!bestellen.contains(e.target)) bestellen.open = false;
  });

  // Escape schließt Menü und Bestellliste
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!menu.classList.contains('hidden')) { setzen(false); toggle.focus(); }
    if (bestellen.open) { bestellen.open = false; bestellen.querySelector('summary').focus(); }
  });

  // Startseite: Kopfzeile ganz oben durchsichtig, beim Scrollen mattes Glas
  if (document.body.classList.contains('start')) {
    var oben = function () { document.body.classList.toggle('oben', scrollY < 24); };
    oben();
    addEventListener('scroll', oben, { passive: true });
  }

  // Kein Kontextmenü auf Bildern (wie bisher)
  document.addEventListener('contextmenu', function (e) {
    if (e.target.tagName === 'IMG') e.preventDefault();
  });
})();

// Inhalte gleiten beim Scrollen herein (nur wenn Bewegung erlaubt ist)
(function () {
  var teile = document.querySelectorAll('.zeigen');
  if (!document.documentElement.classList.contains('js')) return;
  if (!('IntersectionObserver' in window)) {
    teile.forEach(function (t) { t.classList.add('da'); });
    return;
  }
  var beobachter = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('da');
      beobachter.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  teile.forEach(function (t) { beobachter.observe(t); });
})();

// Funken über dem Grillfoto und über dem Glut-Video: laufen nur, solange sie zu sehen sind
document.querySelectorAll('.funken').forEach(function (flaeche) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // data-anzahl="handy,breit" legt fest, wie viele Funken fliegen
  var anzahlen = (flaeche.dataset.anzahl || '18,48').split(',').map(Number);
  // data-ausgluehen: ab welchem Anteil der Höhe die Funken verblassen (1 = von unten an)
  var ausgluehen = +(flaeche.dataset.ausgluehen || 1);
  var ctx = flaeche.getContext('2d');
  var farben = ['#ff5722', '#ff9800', '#ffcc80'];
  var funken = [], breite, hoehe, letzte = 0, bild = 0;
  // data-glut: Funken springen vom Grill auf, werden von der Luft gebremst, leuchten teils auf und verglühen langsam
  var glut = 'glut' in flaeche.dataset, grill = flaeche.parentNode.querySelector('.feuer'), grillOben = 0, grillUnten = 0;
  var hitze = ['#fff1c4', '#ffc35a', '#ff8a1f', '#d9400f'];

  function neu(f, start) {
    f.x = Math.random() * breite;
    if (glut) {
      var z = Math.random();
      f.r = .6 + z * z * z * 3.2;
      f.tempo = (80 + Math.random() * Math.random() * 420) * (start ? .4 : 1);
      f.y = start ? Math.random() * grillUnten : grillUnten - Math.random() * (grillUnten - grillOben);
      f.dauer = 2 + Math.random() * 4;
      f.alter = start ? Math.random() * f.dauer : 0;
      f.blitz = Math.random() < .25 ? Math.random() * f.dauer * .6 : -9;
      f.wind = (Math.random() - .5) * 30;
      f.phase = Math.random() * 6.28;
      return f;
    }
    f.y = start ? Math.random() * hoehe : hoehe + 10;
    f.r = .6 + Math.random() * 1.8;
    f.tempo = 35 + Math.random() * 75;
    f.phase = Math.random() * 6.28;
    f.farbe = farben[Math.floor(Math.random() * 3)];
    return f;
  }
  function groesse() {
    var dpr = Math.min(devicePixelRatio || 1, +(flaeche.dataset.dpr || 1.5));
    breite = flaeche.clientWidth;
    hoehe = flaeche.clientHeight;
    flaeche.width = breite * dpr;
    flaeche.height = hoehe * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (grill) {
      // Absprungzone: Glutbett im unteren Teil des Videos
      grillUnten = hoehe - grill.offsetHeight * .12;
      grillOben = hoehe - grill.offsetHeight * .4;
    }
    var anzahl = breite < 768 ? anzahlen[0] : anzahlen[1];
    while (funken.length < anzahl) funken.push(neu({}, true));
    funken.length = anzahl;
  }
  function zeichnen(t) {
    var dt = Math.min((t - letzte) / 1000, .05);
    letzte = t;
    ctx.clearRect(0, 0, breite, hoehe);
    funken.forEach(function (f) {
      var kraft, r = f.r;
      if (glut) {
        f.alter += dt;
        if (f.alter > f.dauer || f.y < -10) return neu(f);
        f.tempo *= 1 - .6 * dt;
        f.y -= (f.tempo + 28) * dt;
        f.phase += dt * 2.4;
        f.x += (Math.sin(f.phase) * 22 + f.wind) * dt;
        var rest = 1 - f.alter / f.dauer;
        var aufleuchten = Math.max(0, 1 - Math.abs(f.alter - f.blitz) / .18);
        kraft = Math.min(1, Math.pow(rest, .7) * (.75 + .25 * Math.sin(f.phase * 4)) + aufleuchten);
        r *= 1 + aufleuchten * .8;
        ctx.fillStyle = aufleuchten > .3 ? hitze[0] : hitze[Math.min(3, Math.floor((1 - rest) * 4))];
      } else {
        f.y -= f.tempo * dt;
        f.phase += dt * 2;
        f.x += Math.sin(f.phase) * 18 * dt;
        if (f.y < -10) neu(f);
        kraft = Math.min(1, Math.max(0, f.y / hoehe / ausgluehen)) * (.65 + .35 * Math.sin(f.phase * 3));
        ctx.fillStyle = f.farbe;
      }
      ctx.globalAlpha = kraft * .06;
      ctx.beginPath(); ctx.arc(f.x, f.y, r * 4, 0, 6.29); ctx.fill();
      ctx.globalAlpha = kraft * .2;
      ctx.beginPath(); ctx.arc(f.x, f.y, r * 2, 0, 6.29); ctx.fill();
      ctx.globalAlpha = kraft;
      ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, 6.29); ctx.fill();
    });
    bild = requestAnimationFrame(zeichnen);
  }
  groesse();
  new ResizeObserver(groesse).observe(flaeche);
  new IntersectionObserver(function (e) {
    cancelAnimationFrame(bild);
    if (e[e.length - 1].isIntersecting) bild = requestAnimationFrame(zeichnen);
  }).observe(flaeche);
});

// Glut-Video im Bereich Warum: laedt und laeuft erst, wenn es in die Naehe des Bildschirms kommt
(function () {
  var video = document.querySelector('.feuer video');
  if (!video || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(function (e) {
    if (e[e.length - 1].isIntersecting) {
      var start = video.play();
      if (start) start.catch(function () { /* z. B. iPhone im Stromsparmodus: das Foto bleibt stehen */ });
    } else video.pause();
  }, { rootMargin: '200px 0px' }).observe(video);
})();
