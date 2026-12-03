/* =====================================================
   LINKS DE CHECKOUT — TROQUE SÓ AQUI (vale para toda a página)
   Cada botão tem data-checkout="NOME" e recebe o link abaixo.
   Quando tiver os links da Mivvo (ou outra plataforma),
   substitua os placeholders pelas URLs completas.
   ===================================================== */
var CHECKOUT = {
  COMPLETO: "https://app.mivvo.com.br/checkout/01a23403-0d43-7e78-8a16-6e5620013c54"   // Pacote Completo R$ 47,90
};

(function () {
  var UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "src",
    "sck"
  ];
  var CHECKOUT_EVENTS = {
    COMPLETO: { value: 47.90, content_name: "Pacote Completo" }
  };

  function isHttpUrl(url) {
    return /^https?:\/\//i.test(url);
  }

  function withUtm(url) {
    if (!isHttpUrl(url)) return url;
    var incoming = new URLSearchParams(location.search);
    var extra = [];
    for (var i = 0; i < UTM_KEYS.length; i++) {
      var key = UTM_KEYS[i];
      var val = incoming.get(key);
      if (val) extra.push(encodeURIComponent(key) + "=" + encodeURIComponent(val));
    }
    if (!extra.length) return url;
    return url + (url.indexOf("?") > -1 ? "&" : "?") + extra.join("&");
  }

  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    var key = a.getAttribute("data-checkout");
    var url = withUtm(CHECKOUT[key] || "#oferta");
    a.setAttribute("href", url);
    a.addEventListener("click", function () {
      if (typeof fbq !== "function") return;
      if (!isHttpUrl(url)) return;
      var ev = CHECKOUT_EVENTS[key];
      if (!ev) return;
      fbq("track", "InitiateCheckout", {
        value: ev.value,
        currency: "BRL",
        content_name: ev.content_name
      });
    });
  });

  document.querySelectorAll('a[href="#oferta"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.getElementById("oferta");
      if (!target) return;
      e.preventDefault();
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", "#oferta");
    });
  });
})();

/* Carrosséis automáticos: movimento contínuo e suave, sem emenda.
   Pausa com o mouse em cima, aceita arrastar (dedo ou mouse) e botões. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SPEED = reduce ? 0 : 42; // px por segundo

  document.querySelectorAll("[data-carousel]").forEach(function (c) {
    var vp = c.querySelector(".carousel-viewport");
    if (!vp) return;

    var track = document.createElement("div");
    track.className = "carousel-track";
    Array.prototype.slice.call(vp.children).forEach(function (el) { track.appendChild(el); });
    var originals = Array.prototype.slice.call(track.children);
    originals.forEach(function (el) {
      var cl = el.cloneNode(true);
      cl.setAttribute("aria-hidden", "true");
      var im = cl.querySelector("img");
      if (im) { im.alt = ""; im.loading = "lazy"; }
      track.appendChild(cl);
    });
    vp.appendChild(track);

    var pos = 0, loopW = 0, last = 0;
    var hover = false, dragging = false, resumeAt = 0;
    var startX = 0, startPos = 0, tween = null;

    function measure() {
      var kids = track.children;
      loopW = kids[originals.length].offsetLeft - kids[0].offsetLeft;
    }
    function wrap() {
      if (loopW <= 0) return;
      pos = ((pos % loopW) + loopW) % loopW;
    }
    function step() {
      var f = track.children[0];
      return f ? f.getBoundingClientRect().width + 16 : vp.clientWidth * 0.8;
    }
    function frame(t) {
      var dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      if (!loopW) measure();
      if (tween) {
        var p = Math.min((t - tween.t0) / 600, 1);
        var e = 1 - Math.pow(1 - p, 3);
        pos = tween.from + (tween.to - tween.from) * e;
        if (p >= 1) { tween = null; resumeAt = t + 1200; }
      } else if (!dragging && !hover && t >= resumeAt) {
        pos += SPEED * dt;
      }
      wrap();
      track.style.transform = "translate3d(" + (-pos).toFixed(2) + "px,0,0)";
      requestAnimationFrame(frame);
    }

    vp.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hover = true; });
    vp.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hover = false; });
    vp.addEventListener("pointerdown", function (e) {
      dragging = true; tween = null;
      startX = e.clientX; startPos = pos;
      vp.classList.add("dragging");
      if (vp.setPointerCapture) vp.setPointerCapture(e.pointerId);
    });
    vp.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      pos = startPos - (e.clientX - startX);
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      vp.classList.remove("dragging");
      resumeAt = performance.now() + 1500;
    }
    vp.addEventListener("pointerup", endDrag);
    vp.addEventListener("pointercancel", endDrag);

    function go(dir) {
      wrap();
      tween = { from: pos, to: pos + dir * step() * 2, t0: performance.now() };
    }
    c.querySelector(".prev").addEventListener("click", function () { go(-1); });
    c.querySelector(".next").addEventListener("click", function () { go(1); });
    window.addEventListener("resize", function () { loopW = 0; });

    requestAnimationFrame(function (t) { last = t; requestAnimationFrame(frame); });
  });
})();

/* Botão do WhatsApp: só aparece depois que o hero sai da tela */
(function () {
  var wa = document.querySelector(".wa-float");
  var hero = document.querySelector(".hero");
  if (!wa || !hero) return;
  function update() {
    wa.classList.toggle("show", hero.getBoundingClientRect().bottom <= 80);
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
