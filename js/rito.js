/* =========================================================
   RITO — animações e funcionamento geral do site
   ========================================================= */
(function () {
  "use strict";
  // ====== CONTATOS DA RITO ======
  var CONTATO = { whatsapp: "5562982339805", instagram: "rito.criativo", email: "contato@ritostudio.shop" };
  // ==============================

  var $ = function (s) { return document.querySelector(s); };
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINO = matchMedia("(pointer:fine)").matches;

  /* ---------- intro (uma vez por visita) ---------- */
  var intro = $("#intro"), visto = false;
  try { visto = sessionStorage.getItem("rito-intro") === "1"; } catch (e) {}
  function liberar() { document.documentElement.classList.add("pronto"); }
  if (RM || visto) { intro.remove(); liberar(); }
  else {
    try { sessionStorage.setItem("rito-intro", "1"); } catch (e) {}
    var n = 0, num = $("#introNum");
    var t = setInterval(function () {
      n = Math.min(100, n + 4 + Math.round(Math.random() * 9)); num.textContent = n;
      if (n >= 100) {
        clearInterval(t);
        setTimeout(function () { intro.classList.add("sai"); liberar(); setTimeout(function () { intro.remove(); }, 1000); }, 220);
      }
    }, 55);
    intro.addEventListener("click", function () { n = 99; });
  }

  /* ---------- cursor ---------- */
  if (FINO && !RM) {
    var cur = $(".cur"), dot = $(".cur-dot"), lab = cur.querySelector("span"), mx = -100, my = -100, cx = -100, cy = -100;
    addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)"; });
    (function seg() { cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18; cur.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)"; requestAnimationFrame(seg); })();
    document.addEventListener("pointerover", function (e) {
      var a = e.target.closest("[data-cursor],.prod,.pet");
      if (a) { cur.classList.add("grande"); lab.textContent = a.dataset.cursor || (a.classList.contains("pet") ? "Oi!" : "Criar"); }
      else cur.classList.remove("grande");
    });
  } else { var c1 = $(".cur"), c2 = $(".cur-dot"); if (c1) c1.remove(); if (c2) c2.remove(); }

  /* ---------- faixa que corre ---------- */
  var palavras = ["Canecas", "Camisetas", "Ecobags", "Kits corporativos", "Brindes de evento", "Presentes", "Merch de marca"];
  var linha = palavras.map(function (w) { return "<span>" + w + "<i></i></span>"; }).join("");
  $("#mq").innerHTML = linha + linha;

  /* ---------- palavra que gira ---------- */
  (function () {
    var s = [].slice.call(document.querySelectorAll("#rot span")), k = 0;
    if (RM) return;
    setInterval(function () { var p = s[k]; p.className = "off"; setTimeout(function () { p.className = ""; }, 600); k = (k + 1) % s.length; s[k].className = "on"; }, 2400);
  })();

  /* ---------- produtos: galeria lateral ---------- */
  var P = window.RITO_PRODUTOS, svg = window.RITO_svgProduto;
  var IMG = '<image href="img/rito-mark.webp" x="6" y="10" width="88" height="80" preserveAspectRatio="xMidYMid meet"/>';
  var CARDS = [
    ["camiseta", "frente", "#1b1b1d", "Camisetas", "Uniformes", "Para equipe, evento, família ou coleção própria. Frente e costas."],
    ["caneca", "frente", "#fdfdfd", "Canecas", "Presentes", "Nome, foto, frase ou logo, dos dois lados da caneca."],
    ["ecobag", "frente", "#e9dfcc", "Ecobags", "Eventos", "Sacolas de algodão que viram vitrine da sua marca."]
  ];
  var kit = '<svg viewBox="0 0 300 300" aria-hidden="true"><ellipse cx="150" cy="266" rx="110" ry="10" fill="#000" opacity=".12"/><path d="M50 130h200v118q0 10-10 10H60q-10 0-10-10z" fill="#c9a77c"/><path d="M40 108h220v28H40z" fill="#d8b98f"/><path d="M138 108h24v150h-24z" fill="#ef5b0c"/><circle cx="150" cy="104" r="16" fill="none" stroke="#ef5b0c" stroke-width="8"/><rect x="72" y="158" width="58" height="72" rx="6" fill="#fff" opacity=".92"/><image href="img/rito-mark.webp" x="75" y="168" width="52" height="46"/></svg>';
  $("#trilho").innerHTML = CARDS.map(function (c) {
    return '<article class="prod"><span class="pill">' + c[4] + '</span><div class="arte"><span class="blob"></span>' + svg(c[0], c[1], c[2], IMG) + "</div><h3>" + c[3] + "</h3><p>" + c[5] + "</p></article>";
  }).join("") +
    '<article class="prod"><span class="pill">Empresas</span><div class="arte"><span class="blob"></span>' + kit + "</div><h3>Kits e brindes</h3><p>Combinações para boas-vindas, datas comemorativas e clientes.</p></article>" +
    '<article class="prod prod--fim"><h3>Tem uma ideia?<br>Monte ela aqui.</h3><a class="btn btn--laranja" href="#crie" data-cursor="Criar">Abrir o estúdio</a></article>';

  var gal = $("#galeria"), trilho = $("#trilho"), barraGal = $("#barraGal");
  var lateral = function () { return !RM && innerWidth > 820; };

  /* ---------- coleção (em breve) ---------- */
  $("#vitrine").innerHTML = ["Frase nº 1", "Frase nº 2", "Frase nº 3", "Frase nº 4"].map(function (t) {
    return '<div class="vaga revela">' + t + "<small>em breve</small></div>";
  }).join("");

  /* ---------- etapas e públicos ---------- */
  var ETAPAS = [["Conversa", "Você conta a ocasião, a quantidade e o prazo. Se tiver referência, manda junto."], ["Arte", "A equipe cria ou adapta a estampa pensando no tamanho e no formato de cada peça."], ["Aprovação", "Você recebe o mockup e só seguimos quando estiver do jeito que imaginou."], ["Produção", "As peças são personalizadas e conferidas uma a uma."], ["Entrega", "Embalado e pronto para presentear, distribuir ou vender."]];
  $("#steps").insertAdjacentHTML("beforeend", ETAPAS.map(function (e) { return "<li><h3>" + e[0] + "</h3><p>" + e[1] + "</p></li>"; }).join(""));
  var QUEM = [["Empresas", "Kits de boas-vindas, datas comemorativas e brindes para clientes.", ["Onboarding", "Fim de ano", "Uniforme"]], ["Eventos", "Peças que ficam de lembrança depois que a festa acaba.", ["Casamento", "Formatura", "Corrida"]], ["Presentes", "Aquela caneca que só faz sentido para uma pessoa.", ["Aniversário", "Dia dos pais", "Amigo secreto"]], ["Marcas e criadores", "Merch para quem tem público e quer algo à altura.", ["Coleção", "Loja online", "Lançamento"]]];
  $("#who").innerHTML = QUEM.map(function (q) { return '<article class="revela"><div><h3>' + q[0] + '</h3><p style="margin-top:10px">' + q[1] + "</p></div><ul>" + q[2].map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></article>"; }).join("");

  /* ---------- rolagem: barra, nav, galeria, manifesto, etapas ---------- */
  var man = [].slice.call(document.querySelectorAll("#man b")), ultimoY = 0;
  function rolar() {
    var h = document.documentElement, y = h.scrollTop, max = h.scrollHeight - innerHeight;
    $("#bar").style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    var nav = $("#nav"); nav.classList.toggle("solid", y > 30); nav.classList.toggle("some", y > ultimoY && y > 600); ultimoY = y;
    if (lateral()) {
      var r = gal.getBoundingClientRect(), total = gal.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / total));
      var dist = trilho.scrollWidth - innerWidth;
      trilho.style.transform = "translateX(" + (-p * Math.max(0, dist)) + "px)";
      barraGal.style.transform = "scaleX(" + p + ")";
    } else trilho.style.transform = "";
    var m = $("#man").getBoundingClientRect(), t = Math.min(1, Math.max(0, (innerHeight * 0.85 - m.top) / (m.height + innerHeight * 0.35)));
    man.forEach(function (b, i) { b.classList.toggle("lit", t > i / man.length); });
    var st = $("#steps").getBoundingClientRect(), f = Math.min(1, Math.max(0, (innerHeight * 0.6 - st.top) / st.height));
    $("#fill").style.transform = "scaleY(" + f + ")";
    document.querySelectorAll("#steps li").forEach(function (li) { li.classList.toggle("lit", li.getBoundingClientRect().top < innerHeight * 0.6); });
  }
  addEventListener("scroll", rolar, { passive: true });
  addEventListener("resize", rolar);

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
  document.querySelectorAll(".revela").forEach(function (el) { io.observe(el); });

  /* ---------- adesivo 3D ---------- */
  var stk = $("#sticker");
  if (!RM && FINO) addEventListener("pointermove", function (e) {
    var r = stk.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / innerWidth, y = (e.clientY - r.top - r.height / 2) / innerHeight;
    stk.style.transform = "perspective(900px) rotateY(" + x * 22 + "deg) rotateX(" + -y * 22 + "deg)";
  });

  /* ---------- formulário ---------- */
  $("#form").onsubmit = function (e) {
    e.preventDefault();
    var nome = $("#fNome");
    if (!nome.value.trim()) { nome.focus(); nome.style.borderColor = "var(--or)"; return; }
    var m = "Olá, Rito! Sou " + nome.value.trim() + ".\nProduto: " + $("#fProd").value + "\nQuantidade: " + ($("#fQtd").value || "a definir") + "\nContato: " + ($("#fCont").value || "—") + "\n\n" + $("#fMsg").value;
    $("#outTxt").textContent = m; $("#out").classList.add("show");
    var wa = $("#wa");
    if (CONTATO.whatsapp) { wa.href = "https://wa.me/" + CONTATO.whatsapp + "?text=" + encodeURIComponent(m); wa.style.display = ""; $("#outNote").textContent = "Se você montou a arte no site, anexe no WhatsApp a imagem da prévia que foi baixada."; }
    else { wa.style.display = "none"; }
  };
  $("#copy").onclick = function () {
    var b = $("#copy");
    navigator.clipboard.writeText($("#outTxt").textContent).then(function () { b.textContent = "Copiada!"; }, function () { b.textContent = "Selecione e copie o texto acima"; });
  };

  /* ---------- rodapé ---------- */
  var L = [];
  if (CONTATO.whatsapp) L.push('<a href="https://wa.me/' + CONTATO.whatsapp + '">WhatsApp (62) 98233-9805</a>');
  if (CONTATO.instagram) L.push('<a href="https://instagram.com/' + CONTATO.instagram + '">@' + CONTATO.instagram + "</a>");
  if (CONTATO.email) L.push('<a href="mailto:' + CONTATO.email + '">' + CONTATO.email + "</a>");
  $("#ftLinks").innerHTML = L.join("");
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- partículas do topo (papéis de tinta) ---------- */
  var cv = $("#fx"), g = cv.getContext("2d"), hero = $("#topo"), W, H, DPR, PT = [], px = -9e3, py = -9e3, ativo = 0, rodando = true, tm = 0;
  var PAL = ["#ef5b0c", "#ef5b0c", "#121212", "#121212", "#b9b2a6", "#f2a36b"];
  function tamanho() {
    DPR = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = Math.round(Math.min(520, W * H / 2600));
    while (PT.length < n) { var a = Math.random() * 6.28, d = Math.max(W, H); PT.push({ hx: Math.random() * W, hy: Math.random() * H, x: W / 2 + Math.cos(a) * d, y: H / 2 + Math.sin(a) * d, vx: 0, vy: 0, s: 2 + Math.random() * 6, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.05, t: Math.random() * 3 | 0, c: Math.random() * PAL.length | 0, ph: Math.random() * 6.28, o: Math.random() < 0.5 ? 1 : -1 }); }
    PT.length = n;
    PT.forEach(function (p) { if (p.hx > W) p.hx = Math.random() * W; if (p.hy > H) p.hy = Math.random() * H; });
  }
  function forma(p) {
    var s = p.s; g.beginPath();
    if (p.t === 0) { g.moveTo(0, -s); g.lineTo(s * 0.9, s * 0.7); g.lineTo(-s * 0.9, s * 0.7); g.closePath(); g.fill(); }
    else if (p.t === 1) { g.arc(0, 0, s * 0.55, 0, 6.28); g.fill(); }
    else { g.lineWidth = Math.max(1.2, s * 0.35); g.lineCap = "round"; g.moveTo(-s, 0); g.quadraticCurveTo(0, -s, s, 0); g.stroke(); }
  }
  function quadro() {
    if (!rodando) return;
    tm += 0.016; g.clearRect(0, 0, W, H); ativo += ((px > -1e3 ? 1 : 0) - ativo) * 0.05;
    for (var i = 0; i < PT.length; i++) {
      var p = PT[i], dx = px - p.x, dy = py - p.y, d = Math.hypot(dx, dy);
      var tx = p.hx + Math.sin(tm * 0.6 + p.ph) * 18, ty = p.hy + Math.cos(tm * 0.5 + p.ph) * 18;
      p.vx += (tx - p.x) * 0.0025; p.vy += (ty - p.y) * 0.0025;
      if (ativo > 0.01 && d < 260) { var f = (1 - d / 260) * ativo; p.vx += dx / d * f * 1.1 - dy / d * f * 1.6 * p.o; p.vy += dy / d * f * 1.1 + dx / d * f * 1.6 * p.o; if (d < 34) { p.vx -= dx / d * 1.4; p.vy -= dy / d * 1.4; } }
      p.vx *= 0.92; p.vy *= 0.92; p.x += p.vx; p.y += p.vy; p.r += p.vr + p.vx * 0.01;
      var sp = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = 0.35 + sp * 0.55; g.fillStyle = g.strokeStyle = PAL[p.c]; forma(p); g.restore();
    }
    requestAnimationFrame(quadro);
  }
  function estouro(x, y) { PT.forEach(function (p) { var dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1; if (d < 420) { var f = (1 - d / 420) * 28; p.vx += dx / d * f; p.vy += dy / d * f; p.vr += (Math.random() - 0.5) * 0.3; } }); }
  tamanho(); addEventListener("resize", tamanho);
  hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
  hero.addEventListener("pointerleave", function () { px = py = -9e3; });
  hero.addEventListener("pointerdown", function (e) { if (e.target.closest("a,button,.pet")) return; var r = hero.getBoundingClientRect(); estouro(e.clientX - r.left, e.clientY - r.top); });
  new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !rodando && !RM) { rodando = true; requestAnimationFrame(quadro); } else if (!v) rodando = false; }).observe(hero);
  if (RM) { PT.forEach(function (p) { p.x = p.hx; p.y = p.hy; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = 0.4; g.fillStyle = g.strokeStyle = PAL[p.c]; forma(p); g.restore(); }); rodando = false; }
  else requestAnimationFrame(quadro);

  /* ---------- Rito & Sheldon ---------- */
  if (window.RITO_PETS) window.RITO_PETS.iniciar();
  rolar();
})();
