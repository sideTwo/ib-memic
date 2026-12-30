/* =========================================================
   Ingenieurbüro Memic — Interaktionen
   Kein Framework, keine externen Abhängigkeiten.
   Alles hier ist Zugabe: Ohne diese Datei ist die Seite
   vollständig lesbar, die Zeichnungen stehen einfach fertig da.
   ========================================================= */
(function () {
  "use strict";

  var html = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hatIO = "IntersectionObserver" in window;

  function klemme(wert, min, max) { return Math.min(max, Math.max(min, wert)); }

  /* ---------- Jahreszahl in der Fußzeile ---------- */
  var jahr = document.getElementById("jahr");
  if (jahr) jahr.textContent = new Date().getFullYear();

  /* ---------- Mobiles Menü ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  function schliesseNav() {
    if (!burger || !nav) return;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Menü öffnen");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      if (burger.getAttribute("aria-expanded") === "true") {
        schliesseNav();
      } else {
        burger.setAttribute("aria-expanded", "true");
        burger.setAttribute("aria-label", "Menü schließen");
        nav.classList.add("is-open");
        document.body.classList.add("nav-open");
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) schliesseNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") schliesseNav();
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (e) {
      if (e.matches) schliesseNav();
    });
  }

  /* ---------- Kopfleiste: Linie beim Scrollen, Höhe messen ---------- */
  var kopf = document.getElementById("kopf") || document.querySelector(".kopf");
  function messeKopf() {
    if (kopf) html.style.setProperty("--kopf-h", kopf.offsetHeight + "px");
  }
  messeKopf();
  window.addEventListener("resize", messeKopf);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(messeKopf);

  /* ---------- Aktiver Menüpunkt ---------- */
  var navLinks = nav ? nav.querySelectorAll('.nav__liste a[href^="#"]') : [];
  var spyZiele = [];
  navLinks.forEach(function (link) {
    var el = document.querySelector(link.getAttribute("href"));
    if (el) spyZiele.push({ link: link, el: el });
  });
  if (spyZiele.length && hatIO) {
    var spy = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        spyZiele.forEach(function (z) { z.link.classList.toggle("is-active", z.el === e.target); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spyZiele.forEach(function (z) { spy.observe(z.el); });
  }

  /* ---------- Zeichnungen Strich für Strich ----------
     Jede Linie bekommt eine Strichelung, die genau so lang ist wie sie
     selbst, und wird dann „herausgeschoben". Weil die Linien mit
     vector-effect: non-scaling-stroke gezeichnet sind, rechnet der
     Browser die Strichelung in Bildschirm-Pixeln — deshalb wird die
     Länge mit dem aktuellen Maßstab der Zeichnung multipliziert. */
  var zeichnungen = Array.prototype.slice.call(document.querySelectorAll("[data-zeichnung]"));

  function zeichne(svg) {
    if (!svg || svg.classList.contains("is-gezeichnet") && !svg._neu) return;
    svg._neu = false;
    var box = svg.viewBox && svg.viewBox.baseVal;
    var breite = svg.getBoundingClientRect().width;
    var massstab = box && box.width ? breite / box.width : 1;
    var linien = Array.prototype.filter.call(svg.querySelectorAll(".s"), function (el) {
      return !el.closest(".f") && typeof el.getTotalLength === "function";
    });
    if (!breite || !linien.length) { svg.classList.add("is-gezeichnet"); return; }

    var schritt = Math.min(0.045, 1.4 / linien.length);
    var dauer = 0.9;
    linien.forEach(function (el, i) {
      var laenge;
      try { laenge = el.getTotalLength() * massstab + 2; } catch (err) { return; }
      el.style.transition = "none";
      el.style.strokeDasharray = laenge + " " + laenge;
      el.style.strokeDashoffset = laenge;
      // Neu aufbauen erzwingen, damit der Übergang auch beim zweiten Mal startet
      el.getBoundingClientRect();
      el.style.transition = "stroke-dashoffset " + dauer + "s cubic-bezier(.65,0,.35,1) " + (i * schritt).toFixed(3) + "s";
    });
    var ende = linien.length * schritt + dauer * 0.6;
    svg.style.setProperty("--f-delay", ende.toFixed(2) + "s");

    window.requestAnimationFrame(function () {
      svg.classList.add("is-gezeichnet");
      linien.forEach(function (el) { el.style.strokeDashoffset = "0"; });
    });

    // Danach aufräumen: Ohne Strichelung bleibt die Linie auch nach
    // einer Größenänderung des Fensters vollständig.
    window.setTimeout(function () {
      linien.forEach(function (el) {
        el.style.transition = "";
        el.style.strokeDasharray = "";
        el.style.strokeDashoffset = "";
      });
    }, (ende + dauer) * 1000 + 200);
  }

  var werdegang = document.querySelector(".werdegang__liste");

  if (!reduceMotion && hatIO && zeichnungen.length) {
    html.classList.add("zeichnen-an");
    var zio = new IntersectionObserver(function (eintraege, obs) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        obs.unobserve(el);
        if (el === werdegang) { el.classList.add("is-gezeichnet"); return; }
        // In der Leistungs-Zeichnung nur das gerade sichtbare Blatt
        if (el.hasAttribute("data-leistung-bild") && !el.classList.contains("is-sichtbar")) return;
        zeichne(el);
      });
    }, { threshold: 0.2 });
    zeichnungen.forEach(function (svg) { zio.observe(svg); });
    if (werdegang) zio.observe(werdegang);

    // Notbremse: Falls der Beobachter nicht auslöst, alles sofort zeigen.
    window.setTimeout(function () {
      if (!document.querySelector(".is-gezeichnet")) html.classList.remove("zeichnen-an");
    }, 2500);
  }

  /* ---------- Leistungen: Akkordeon wechselt die Zeichnung ---------- */
  var leistungen = document.querySelector("[data-leistungen]");
  if (leistungen) {
    var punkte = Array.prototype.slice.call(leistungen.querySelectorAll("details"));
    var planTitel = document.querySelector("[data-plan-titel]");
    var planNr = document.querySelector("[data-plan-nr]");

    punkte.forEach(function (punkt) {
      punkt.addEventListener("toggle", function () {
        if (!punkt.open) return;
        // Ältere Browser kennen <details name> nicht: dort selbst schließen
        punkte.forEach(function (anderer) { if (anderer !== punkt && anderer.open) anderer.open = false; });

        var nr = punkt.getAttribute("data-nr");
        document.querySelectorAll("[data-leistung-bild]").forEach(function (svg) {
          var an = svg.getAttribute("data-leistung-bild") === nr;
          svg.classList.toggle("is-sichtbar", an);
          if (an && html.classList.contains("zeichnen-an")) {
            svg.classList.remove("is-gezeichnet");
            svg._neu = true;
            zeichne(svg);
          }
        });
        if (planTitel) planTitel.textContent = punkt.getAttribute("data-titel");
        if (planNr) planNr.textContent = ("0" + nr).slice(-2);
      });
    });
  }

  /* ---------- Aussage: Wörter werden beim Lesen dunkel ---------- */
  var aussage = document.querySelector("[data-woerter]");
  var woerter = [];

  function zerlege(knoten) {
    Array.prototype.slice.call(knoten.childNodes).forEach(function (kind) {
      if (kind.nodeType === 3) {
        var teile = kind.textContent.split(/(\s+)/);
        var stueck = document.createDocumentFragment();
        teile.forEach(function (teil) {
          if (!teil) return;
          if (/^\s+$/.test(teil)) {
            stueck.appendChild(document.createTextNode(" "));
          } else {
            var span = document.createElement("span");
            span.className = "w";
            span.textContent = teil;
            stueck.appendChild(span);
            woerter.push(span);
          }
        });
        knoten.replaceChild(stueck, kind);
      } else if (kind.nodeType === 1) {
        zerlege(kind);
      }
    });
  }

  if (aussage && !reduceMotion) {
    zerlege(aussage);
    html.classList.add("woerter-an");
  }

  /* ---------- Foto-Band: leichte Parallaxe ---------- */
  var baender = reduceMotion ? [] : Array.prototype.slice.call(document.querySelectorAll("[data-parallaxe]"));

  /* ---------- Der Lastpfad ----------
     Nur am großen Bildschirm mit genug Höhe: Die Zeichnung bleibt stehen,
     der Scrollweg des Abschnitts wird in fünf gleiche Stücke geteilt. */
  var lastpfad = document.querySelector("[data-lastpfad]");
  var buehne = lastpfad ? lastpfad.querySelector(".lastpfad__buehne") : null;
  var schritte = lastpfad ? Array.prototype.slice.call(lastpfad.querySelectorAll(".schritt")) : [];
  var schrittNr = lastpfad ? lastpfad.querySelector("[data-lastpfad-nr]") : null;
  var schrittListe = lastpfad ? lastpfad.querySelector(".schritte") : null;
  var lastpfadMedien = window.matchMedia("(min-width: 1001px) and (min-height: 640px)");
  var lastpfadAn = false;
  var letzterSchritt = -1;

  function setzeSchritt(n) {
    if (n === letzterSchritt) return;
    letzterSchritt = n;
    for (var i = 1; i <= 5; i++) lastpfad.classList.toggle("ab-" + i, i <= n);
    schritte.forEach(function (li, i) { li.classList.toggle("is-aktiv", i + 1 === n); });
    if (schrittNr) schrittNr.textContent = "0" + n;
    if (schrittListe) schrittListe.style.setProperty("--fortschritt", (n / 5).toFixed(2));
  }

  function pruefeLastpfad() {
    if (!lastpfad) return;
    var soll = !reduceMotion && lastpfadMedien.matches;
    if (soll === lastpfadAn) return;
    lastpfadAn = soll;
    html.classList.toggle("lastpfad-an", soll);
    letzterSchritt = -1;
    if (!soll) {
      for (var i = 1; i <= 5; i++) lastpfad.classList.remove("ab-" + i);
      schritte.forEach(function (li) { li.classList.remove("is-aktiv"); });
      if (schrittNr) schrittNr.textContent = "05";
      if (schrittListe) schrittListe.style.removeProperty("--fortschritt");
    }
  }
  pruefeLastpfad();
  if (lastpfadMedien.addEventListener) lastpfadMedien.addEventListener("change", function () { pruefeLastpfad(); bild(); });

  // Klick auf einen Schritt springt an dessen Stelle im Scrollweg
  schritte.forEach(function (li, i) {
    li.addEventListener("click", function () {
      if (!lastpfadAn) return;
      var weg = lastpfad.offsetHeight - buehne.offsetHeight;
      var oben = lastpfad.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: oben + weg * (i + 0.5) / 5, behavior: "smooth" });
    });
  });

  /* ---------- Ein gemeinsamer Scroll-Takt für alles ---------- */
  var geplant = false;

  function bild() {
    geplant = false;
    var vh = window.innerHeight;

    if (kopf) kopf.classList.toggle("is-stuck", window.scrollY > 8);

    if (woerter.length) {
      var r = aussage.getBoundingClientRect();
      var p = klemme((vh * 0.88 - r.top) / (r.height + vh * 0.35), 0, 1);
      var anzahl = Math.round(p * woerter.length);
      for (var i = 0; i < woerter.length; i++) woerter[i].classList.toggle("is-an", i < anzahl);
    }

    baender.forEach(function (band) {
      var rb = band.getBoundingClientRect();
      if (rb.bottom < 0 || rb.top > vh) return;
      var mitte = rb.top + rb.height / 2 - vh / 2;
      var img = band.querySelector("img");
      if (img) img.style.setProperty("--versatz", (mitte * -0.12).toFixed(1) + "px");
    });

    if (lastpfadAn && buehne) {
      var rl = lastpfad.getBoundingClientRect();
      var weg = lastpfad.offsetHeight - buehne.offsetHeight;
      var fortschritt = weg > 0 ? klemme(-rl.top / weg, 0, 0.9999) : 1;
      setzeSchritt(Math.floor(fortschritt * 5) + 1);
    }
  }

  function planeBild() {
    if (geplant) return;
    geplant = true;
    window.requestAnimationFrame(bild);
  }
  window.addEventListener("scroll", planeBild, { passive: true });
  window.addEventListener("resize", planeBild);
  bild();

  /* ---------- Einblenden beim Scrollen ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && !reduceMotion && hatIO) {
    html.classList.add("reveal-on");
    var rio = new IntersectionObserver(function (eintraege, obs) {
      eintraege.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        var el = e.target;
        window.setTimeout(function () { el.classList.add("is-in"); }, Math.min(i, 5) * 70);
        obs.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { rio.observe(el); });
    window.setTimeout(function () {
      if (!document.querySelector(".reveal.is-in")) reveals.forEach(function (el) { el.classList.add("is-in"); });
    }, 1500);
  }

  /* ---------- Pläne: Karte öffnet das ganze Blatt ----------
     Das große Blatt wird erst beim Öffnen geladen. Im Fenster blättern die
     Pfeile (auch die Pfeiltasten), Escape schließt. Die Lupe gibt es nur im
     Fenster und nur mit Maus; sie lädt die große Fassung erst beim ersten
     Überfahren. Auf dem Stapel selbst ist bewusst keine Lupe. */
  /* ---------- Projekte: Stapel durchblättern ----------
     data-rang 1 liegt oben, ab 5 liegen alle Blätter gemeinsam darunter. Die
     Tafel daneben zeigt immer die Angaben des obersten Blatts. */
  var liste = function (wahl, wo) { return Array.prototype.slice.call((wo || document).querySelectorAll(wahl)); };

  liste("[data-stapel]").forEach(function (block) {
    var blaetter = liste(".planblatt", block);
    var tafel = block.querySelector("[data-tafel]");
    if (!blaetter.length || !tafel) return;
    var text = tafel.querySelector(".tafel__text");
    var oben = 0;

    var stelle = function (ziel, richtung) {
      var vorher = oben;
      oben = (ziel + blaetter.length) % blaetter.length;
      if (oben === vorher) return;
      blaetter.forEach(function (b, i) {
        b.setAttribute("data-rang", Math.min(5, (i - oben + blaetter.length) % blaetter.length + 1));
        b.classList.remove("is-weg", "is-her");
      });
      var b = blaetter[oben];
      if (!reduceMotion && richtung) {
        void block.offsetWidth; // Animation bei schnellem Klicken neu starten
        if (richtung > 0) blaetter[vorher].classList.add("is-weg"); else b.classList.add("is-her");
      }
      ["kopf", "titel", "ort", "detail"].forEach(function (f) {
        tafel.querySelector("[data-t-" + f + "]").textContent = b.getAttribute("data-" + f) || "";
      });
      tafel.querySelector("[data-t-zahl]").textContent = oben + 1;
      if (!reduceMotion) {
        text.classList.remove("is-neu");
        void text.offsetWidth;
        text.classList.add("is-neu");
      }
    };
    blaetter.forEach(function (b, i) {
      b.addEventListener("animationend", function (e) { if (e.target === b) b.classList.remove("is-weg", "is-her"); });
      // Verdeckte Blätter nicht einzeln mit Tab ansteuern, dafür sind die Pfeile da
      b.zeigeOben = function () { stelle(i, 0); };
    });
    var tabs = function () { blaetter.forEach(function (b, i) { b.tabIndex = i === oben ? 0 : -1; }); };
    tabs();
    var schritt = function (r) { stelle(oben + r, r); tabs(); };
    liste("[data-stapel-schritt]", block).forEach(function (k) {
      k.addEventListener("click", function () { schritt(Number(k.getAttribute("data-stapel-schritt"))); });
    });
    wischen(block.querySelector(".planstapel__buehne"), schritt);
    block.tabsNeu = tabs;
  });

  /* Wischen am Handy: rechts/links blättert, senkrecht scrollt die Seite */
  function wischen(el, schritt) {
    var x = 0, y = 0;
    el.addEventListener("touchstart", function (e) { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (e.cancelable) e.preventDefault(); // sonst öffnet das Wischen zusätzlich das Blatt
      schritt(dx < 0 ? 1 : -1);
    });
  }

  /* ---------- Projekte: Liste filtern und aufklappen ----------
     Ohne JavaScript stehen alle Projekte offen da. */
  var projektListe = document.querySelector("[data-liste]");
  if (projektListe) {
    var zeilen = liste("li", projektListe);
    var filter = projektListe.querySelector("[data-liste-filter]");
    var mehr = projektListe.querySelector("[data-liste-mehr]");
    var KURZ = window.matchMedia("(max-width: 900px)").matches ? 8 : 12;
    var bereich = "Alle", offen = false;
    var zeigeListe = function () {
      var passend = zeilen.filter(function (z) { return bereich === "Alle" || z.getAttribute("data-bereich") === bereich; });
      zeilen.forEach(function (z) { z.hidden = true; });
      passend.forEach(function (z, i) { z.hidden = !offen && i >= KURZ; });
      mehr.hidden = passend.length <= KURZ;
      mehr.setAttribute("aria-expanded", offen ? "true" : "false");
      mehr.textContent = offen ? "Weniger zeigen" : "Alle " + passend.length + " Projekte zeigen";
    };
    var bereiche = ["Alle"];
    zeilen.forEach(function (z) { var b = z.getAttribute("data-bereich"); if (bereiche.indexOf(b) < 0) bereiche.push(b); });
    bereiche.forEach(function (b) {
      var k = document.createElement("button");
      k.type = "button";
      k.textContent = b;
      var n = document.createElement("span");
      n.textContent = b === "Alle" ? zeilen.length : zeilen.filter(function (z) { return z.getAttribute("data-bereich") === b; }).length;
      k.appendChild(n);
      k.setAttribute("aria-pressed", b === "Alle" ? "true" : "false");
      k.addEventListener("click", function () {
        liste("button", filter).forEach(function (x) { x.setAttribute("aria-pressed", x === k ? "true" : "false"); });
        bereich = b; offen = false; zeigeListe();
      });
      filter.appendChild(k);
    });
    filter.hidden = false;
    mehr.addEventListener("click", function () {
      offen = !offen; zeigeListe();
      if (!offen) filter.scrollIntoView({ block: "center" });
    });
    zeigeListe();
  }

  /* ---------- Galerie: Diashow ----------
     Läuft nur, solange sie zu sehen ist, und hält bei Maus oder Tastatur an.
     Bei „Bewegung reduzieren“ blättert sie nicht von selbst. */
  var show = document.querySelector("[data-diashow]");
  if (show) {
    var DAUER = 6000;
    var klein = liste(".diashow__klein", show);
    var dsBuehne = show.querySelector("[data-ds-buehne]");
    var reihe = show.querySelector("[data-ds-reihe]");
    var pause = show.querySelector("[data-ds-pause]");
    var muster = dsBuehne.querySelector(".diashow__bild");
    var bildNr = 0, uhr = 0, sichtbar = false, ruht = false, angehalten = reduceMotion;
    show.style.setProperty("--ds-dauer", DAUER + "ms");

    var baueBild = function (i) {
      var p = muster.cloneNode(true), basis = klein[i].getAttribute("data-bild");
      p.classList.remove("is-da");
      p.querySelectorAll("source").forEach(function (s) {
        var art = s.type === "image/avif" ? "avif" : "webp";
        s.srcset = basis + "-900." + art + " 900w, " + basis + "-1800." + art + " 1800w";
      });
      var img = p.querySelector("img");
      img.loading = "eager";
      img.alt = klein[i].getAttribute("data-text");
      img.src = basis + "-900.jpg";
      return p;
    };
    var bilder = [muster];
    var hole = function (i) { return bilder[i] || (bilder[i] = baueBild(i)); };

    var takt = function () {
      clearTimeout(uhr);
      var laeuft = sichtbar && !ruht && !angehalten;
      show.classList.toggle("is-laeuft", laeuft);
      if (laeuft) uhr = setTimeout(function () { zeigeBild(bildNr + 1); }, DAUER);
    };
    var zeigeBild = function (i) {
      bildNr = (i + klein.length) % klein.length;
      var nr = bildNr, p = hole(nr), img = p.querySelector("img");
      if (!p.parentNode) dsBuehne.appendChild(p);
      var blende = function () {
        if (nr !== bildNr) return;
        void p.offsetWidth;
        bilder.forEach(function (b) { b.classList.toggle("is-da", b === p); });
      };
      if (img.decode) img.decode().then(blende, blende); else blende();
      klein.forEach(function (k, n) { if (n === nr) k.setAttribute("aria-current", "true"); else k.removeAttribute("aria-current"); });
      if (reihe.scrollWidth > reihe.clientWidth) {
        var li = klein[nr].parentNode;
        reihe.scrollTo({ left: li.offsetLeft - reihe.offsetLeft - (reihe.clientWidth - li.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      }
      show.querySelector("[data-ds-zahl]").textContent = nr + 1;
      show.querySelector("[data-ds-text]").textContent = klein[nr].getAttribute("data-text");
      takt();
    };
    klein.forEach(function (k, i) { k.addEventListener("click", function (e) { e.preventDefault(); zeigeBild(i); }); });
    liste("[data-ds-schritt]", show).forEach(function (k) {
      k.addEventListener("click", function () { zeigeBild(bildNr + Number(k.getAttribute("data-ds-schritt"))); });
    });
    wischen(dsBuehne, function (r) { zeigeBild(bildNr + r); });
    var zeigePause = function () {
      show.classList.toggle("is-angehalten", angehalten);
      pause.setAttribute("aria-label", angehalten ? "Diashow abspielen" : "Diashow anhalten");
      takt();
    };
    pause.hidden = false;
    pause.addEventListener("click", function () { angehalten = !angehalten; ruht = false; zeigePause(); });
    dsBuehne.addEventListener("mouseenter", function () { ruht = true; takt(); });
    dsBuehne.addEventListener("mouseleave", function () { ruht = false; takt(); });
    show.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible") && e.target !== pause) { ruht = true; takt(); } });
    show.addEventListener("focusout", function () { ruht = false; takt(); });
    if (hatIO) new IntersectionObserver(function (e) { sichtbar = e[e.length - 1].isIntersecting; takt(); }, { threshold: .35 }).observe(dsBuehne);
    zeigePause();
  }

  // Alle Blätter aller Stapel. Im Fenster wird nur innerhalb des Stapels
  // geblättert, zu dem das angeklickte Blatt gehört, in derselben Reihenfolge.
  var planKarten = liste(".planblatt[data-voll]");
  var blaetterVon = function (karte) { return liste(".planblatt[data-voll]", karte.closest(".planstapel") || document); };
  var planfenster = document.getElementById("planfenster");

  if (planKarten.length && planfenster && typeof planfenster.showModal === "function") {
    var pfBild = planfenster.querySelector("[data-pf-bild]");
    var pfNr = planfenster.querySelector("[data-pf-nr]");
    var pfTitel = planfenster.querySelector("[data-pf-titel]");
    var pfLink = planfenster.querySelector("[data-pf-link]");
    var pfRahmen = planfenster.querySelector(".planfenster__rahmen");
    var pfLupe = planfenster.querySelector(".lupe");
    var pfIndex = 0;
    var pfLupeBild = "";
    var aktuelleBlaetter = planKarten;

    var zeigePlan = function (index) {
      pfIndex = (index + aktuelleBlaetter.length) % aktuelleBlaetter.length;
      var karte = aktuelleBlaetter[pfIndex];
      var basis = karte.getAttribute("data-voll");
      pfBild.removeAttribute("srcset");
      var format = Number(karte.getAttribute("data-format")) || 1.4142;
      planfenster.style.setProperty("--format", format); // Bewehrungspläne sind breiter als DIN-Blätter
      pfBild.width = 1800;
      pfBild.height = Math.round(1800 / format);
      pfBild.src = basis + "-gross.webp";
      pfBild.alt = karte.getAttribute("data-alt");
      pfNr.textContent = karte.getAttribute("data-nr");
      pfTitel.textContent = karte.getAttribute("data-titel");
      pfLink.href = basis + "-riesig.webp";
      pfLupeBild = basis + "-riesig.webp";
      if (pfLupe) pfLupe.style.backgroundImage = "";
      if (pfRahmen) pfRahmen.classList.remove("is-lupe");
    };

    var pfAusloeser = null;
    var oeffne = function (karte, ausloeser) {
        pfAusloeser = ausloeser;
        aktuelleBlaetter = blaetterVon(karte);
        zeigePlan(aktuelleBlaetter.indexOf(karte));
        planfenster.showModal();
        document.body.classList.add("fenster-offen");
    };
    planKarten.forEach(function (karte) { karte.addEventListener("click", function () { oeffne(karte, null); }); });
    // Zeilen der Projektliste mit eigenem Blatt
    liste("[data-blatt]").forEach(function (knopf) {
      var karte = document.querySelector('#referenzliste .planblatt[data-nr="' + knopf.getAttribute("data-blatt") + '"]');
      if (karte) knopf.addEventListener("click", function () { oeffne(karte, knopf); });
    });
    // Die Seite darf nach dem Schließen nie gesperrt bleiben. Das „close"-
    // Ereignis kommt erst verzögert — deshalb räumen Schließen-Knopf und
    // Hintergrund sofort selbst auf; „close" deckt zusätzlich Escape ab.
    var nachDemSchliessen = function () {
      if (!document.body.classList.contains("fenster-offen")) return;
      document.body.classList.remove("fenster-offen");
      // Das zuletzt angesehene Blatt liegt danach oben auf dem Stapel
      var karte = aktuelleBlaetter[pfIndex];
      if (karte && karte.zeigeOben) { karte.zeigeOben(); karte.closest("[data-stapel]").tabsNeu(); }
      if (pfAusloeser) pfAusloeser.focus(); else if (karte) karte.focus({ preventScroll: true });
    };
    var schliesseFenster = function () {
      if (planfenster.open) planfenster.close();
      nachDemSchliessen();
    };
    planfenster.addEventListener("close", nachDemSchliessen);
    planfenster.addEventListener("cancel", nachDemSchliessen); // Escape, kommt sofort
    planfenster.querySelectorAll("[data-pf-schritt]").forEach(function (knopf) {
      knopf.addEventListener("click", function () {
        zeigePlan(pfIndex + Number(knopf.getAttribute("data-pf-schritt")));
      });
    });
    planfenster.querySelector("[data-pf-zu]").addEventListener("click", schliesseFenster);
    // Klick auf den abgedunkelten Hintergrund schließt ebenfalls
    planfenster.addEventListener("click", function (e) { if (e.target === planfenster) schliesseFenster(); });
    planfenster.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); zeigePlan(pfIndex + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); zeigePlan(pfIndex - 1); }
    });

    if (pfRahmen && pfLupe && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var ZOOM = 2.4;
      pfRahmen.addEventListener("pointerenter", function () {
        if (!pfLupe.style.backgroundImage) pfLupe.style.backgroundImage = "url(\"" + pfLupeBild + "\")";
        pfRahmen.classList.add("is-lupe");
      });
      pfRahmen.addEventListener("pointerleave", function () { pfRahmen.classList.remove("is-lupe"); });
      pfRahmen.addEventListener("pointermove", function (e) {
        var box = pfRahmen.getBoundingClientRect();
        var x = e.clientX - box.left;
        var y = e.clientY - box.top;
        var d = pfLupe.offsetWidth;
        pfLupe.style.transform = "translate(" + (x - d / 2) + "px," + (y - d / 2) + "px)";
        pfLupe.style.backgroundSize = (box.width * ZOOM) + "px " + (box.height * ZOOM) + "px";
        pfLupe.style.backgroundPosition = (d / 2 - x * ZOOM) + "px " + (d / 2 - y * ZOOM) + "px";
      });
    }
  } else {
    // Sehr alte Browser ohne <dialog>: das große Blatt einfach in neuem Tab
    planKarten.forEach(function (karte) {
      karte.addEventListener("click", function () {
        window.open(karte.getAttribute("data-voll") + "-riesig.webp", "_blank", "noopener");
      });
    });
  }

})();
