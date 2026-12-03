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

/* Carrosséis: botões anterior/próximo (rolagem por toque já funciona sem JS) */
(function () {
  document.querySelectorAll("[data-carousel]").forEach(function (c) {
    var vp = c.querySelector(".carousel-viewport");
    if (!vp) return;
    function step() {
      var f = vp.querySelector("figure");
      return f ? f.getBoundingClientRect().width + 16 : vp.clientWidth * 0.8;
    }
    c.querySelector(".prev").addEventListener("click", function () {
      vp.scrollBy({ left: -step() * 2, behavior: "smooth" });
    });
    c.querySelector(".next").addEventListener("click", function () {
      var end = vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 4;
      if (end) vp.scrollTo({ left: 0, behavior: "smooth" });
      else vp.scrollBy({ left: step() * 2, behavior: "smooth" });
    });
  });
})();
