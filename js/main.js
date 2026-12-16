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

// Funken über dem Grillfoto: laufen nur, solange sie zu sehen sind
(function () {
  var flaeche = document.querySelector('.funken');
  if (!flaeche || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = flaeche.getContext('2d');
  var farben = ['#ff5722', '#ff9800', '#ffcc80'];
  var funken = [], breite, hoehe, letzte = 0, bild = 0;

  function neu(f, start) {
    f.x = Math.random() * breite;
    f.y = start ? Math.random() * hoehe : hoehe + 10;
    f.r = .6 + Math.random() * 1.8;
    f.tempo = 35 + Math.random() * 75;
    f.phase = Math.random() * 6.28;
    f.farbe = farben[Math.floor(Math.random() * 3)];
    return f;
  }
  function groesse() {
    var dpr = Math.min(devicePixelRatio || 1, 1.5);
    breite = flaeche.clientWidth;
    hoehe = flaeche.clientHeight;
    flaeche.width = breite * dpr;
    flaeche.height = hoehe * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var anzahl = breite < 768 ? 18 : 48;
    while (funken.length < anzahl) funken.push(neu({}, true));
    funken.length = anzahl;
  }
  function zeichnen(t) {
    var dt = Math.min((t - letzte) / 1000, .05);
    letzte = t;
    ctx.clearRect(0, 0, breite, hoehe);
    funken.forEach(function (f) {
      f.y -= f.tempo * dt;
      f.phase += dt * 2;
      f.x += Math.sin(f.phase) * 18 * dt;
      if (f.y < -10) neu(f);
      var kraft = Math.min(1, Math.max(0, f.y / hoehe)) * (.65 + .35 * Math.sin(f.phase * 3));
      ctx.fillStyle = f.farbe;
      ctx.globalAlpha = kraft * .06;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 4, 0, 6.29); ctx.fill();
      ctx.globalAlpha = kraft * .2;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 2, 0, 6.29); ctx.fill();
      ctx.globalAlpha = kraft;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.29); ctx.fill();
    });
    bild = requestAnimationFrame(zeichnen);
  }
  groesse();
  new ResizeObserver(groesse).observe(flaeche);
  new IntersectionObserver(function (e) {
    cancelAnimationFrame(bild);
    if (e[e.length - 1].isIntersecting) bild = requestAnimationFrame(zeichnen);
  }).observe(flaeche);
})();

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

// Glutfunken über dem Glut-Video: kurze helle Striche, kommen aus dem Video, steigen im Zickzack auf und verglühen oben
(function () {
  var flaeche = document.querySelector('.glutstriche');
  var feuer = document.querySelector('.feuer');
  if (!flaeche || !feuer || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = flaeche.getContext('2d');
  var funken = [], breite, hoehe, start, ende, letzte = 0, bild = 0;

  function neu(f, verteilt) {
    f.x = Math.random() * breite;
    // Absprung im oberen Teil des Videos, wo dort die echten Funken fliegen
    f.y = verteilt ? Math.random() * ende : start + Math.random() * (ende - start);
    f.vy = 50 + Math.random() * 55;
    f.vx = (Math.random() - .5) * 40;
    f.wechsel = Math.random() * .3;
    f.laenge = 3 + Math.random() * 6;
    f.dicke = .7 + Math.random() * .9;
    f.ein = verteilt ? 1 : 0;
    f.flacker = 1;
    return f;
  }
  function groesse() {
    breite = flaeche.clientWidth;
    hoehe = flaeche.clientHeight;
    // grosse Flaeche am Computer: einfache Pixeldichte genuegt fuer die feinen Striche und spart Rechenzeit
    var dpr = Math.min(devicePixelRatio || 1, breite < 768 ? 1.5 : 1);
    flaeche.width = breite * dpr;
    flaeche.height = hoehe * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    start = hoehe - feuer.offsetHeight * .7;
    ende = hoehe - feuer.offsetHeight * .35;
    var anzahl = breite < 768 ? 16 : 36;
    while (funken.length < anzahl) funken.push(neu({}, true));
    funken.length = anzahl;
  }
  function strich(f, farbe, dicke, alpha) {
    var s = f.laenge / Math.hypot(f.vx, f.vy);
    ctx.strokeStyle = farbe;
    ctx.lineWidth = dicke;
    ctx.globalAlpha = alpha;
    ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x - f.vx * s, f.y + f.vy * s); ctx.stroke();
  }
  function zeichnen(t) {
    var dt = Math.min((t - letzte) / 1000, .05);
    letzte = t;
    ctx.clearRect(0, 0, breite, hoehe);
    funken.forEach(function (f) {
      f.wechsel -= dt;
      if (f.wechsel < 0) {
        // Zickzack: die Seitwärtsbewegung kippt in unregelmäßigen Abständen
        f.vx = (f.vx > 0 ? -1 : 1) * (10 + Math.random() * 35);
        f.wechsel = .15 + Math.random() * .35;
      }
      f.x += f.vx * dt;
      f.y -= f.vy * dt;
      if (f.y < -10) neu(f);
      f.ein = Math.min(1, f.ein + dt * 2.5);
      f.flacker += (.45 + Math.random() * .55 - f.flacker) * Math.min(1, dt * 14);
      var kraft = f.ein * f.flacker * Math.min(1, Math.max(0, f.y / (hoehe * .55)));
      strich(f, '#e8a040', f.dicke * 3.2, kraft * .22);
      strich(f, '#ffdc96', f.dicke, kraft);
    });
    bild = requestAnimationFrame(zeichnen);
  }
  groesse();
  new ResizeObserver(groesse).observe(flaeche);
  new IntersectionObserver(function (e) {
    cancelAnimationFrame(bild);
    if (e[e.length - 1].isIntersecting) bild = requestAnimationFrame(zeichnen);
  }).observe(flaeche);
})();
