/* =====================================================
   VSL — mostra preço, botão e o resto da página depois
   de DELAY segundos contados a partir do play.

   O player da Tynk roda em outro domínio, então a página não
   consegue ler o tempo do vídeo. O play é detectado quando a
   pessoa toca/clica no vídeo (a janela perde o foco para o iframe).

   Parâmetros de teste na URL:
     ?t=10      troca os 1:46 por 10 segundos
     ?reveal=1  mostra tudo já
     ?debug=1   mostra um painel com os eventos
   ===================================================== */
(function () {
  var DELAY = 106;        // 1:46
  var FALLBACK = 150;     // se o play não for detectado, revela após 2:30 na página
  var KEY = "vsl_revealed_v1";

  var q = new URLSearchParams(location.search);
  if (q.get("t") && +q.get("t") > 0) DELAY = +q.get("t");
  var debug = q.get("debug") === "1";

  var root = document.documentElement;
  var frame = document.getElementById("vsl");
  var hint = document.getElementById("play-hint");
  var revealed = false, started = false, deadline = 0, tick = null;

  var panel;
  function log(m) {
    if (!debug) return;
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "debug";
      document.body.appendChild(panel);
    }
    var lines = (panel._l = panel._l || []);
    lines.push(new Date().toTimeString().slice(0, 8) + " " + m);
    panel.textContent = lines.slice(-8).join("\n");
  }

  function track(name) {
    try { if (typeof fbq === "function") fbq("trackCustom", name); } catch (e) {}
  }

  function reveal(why) {
    if (revealed) return;
    revealed = true;
    clearInterval(tick);
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    root.classList.remove("locked");
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("reveal-in"); });
    if (hint) hint.classList.add("gone");
    track("VSL_Reveal");
    log("REVEAL (" + why + ")");
  }

  function start(why) {
    if (started || revealed) return;
    started = true;
    deadline = Date.now() + DELAY * 1000;
    if (hint) hint.classList.add("gone");
    track("VSL_Play");
    log("PLAY detectado (" + why + ") → revela em " + DELAY + "s");
    tick = setInterval(function () {
      var left = Math.ceil((deadline - Date.now()) / 1000);
      if (debug && left % 5 === 0) log("faltam " + left + "s");
      if (left <= 0) reveal("tempo");
    }, 500);
  }

  // já viu antes (mesma sessão do navegador)? mostra direto
  var seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (q.get("reveal") === "1" || seen) { reveal(seen ? "já visto" : "parâmetro"); return; }

  // 1) clique/toque no iframe: a janela perde o foco para ele
  window.addEventListener("blur", function () {
    setTimeout(function () {
      if (document.activeElement === frame) start("clique no vídeo");
    }, 0);
  });

  // 2) se o player um dia mandar mensagens, só registramos (modo debug)
  window.addEventListener("message", function (e) {
    if (!/tynk\.ai$/.test(e.origin)) return;
    var d = typeof e.data === "string" ? e.data : JSON.stringify(e.data);
    log("msg tynk: " + String(d).slice(0, 120));
  });

  // 3) rede de segurança: se não detectarmos o play, não deixamos a oferta escondida para sempre
  setTimeout(function () { if (!started) { log("fallback"); reveal("fallback"); } }, FALLBACK * 1000);

  log("pronto · DELAY=" + DELAY + "s");
})();
