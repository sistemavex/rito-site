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

  /* ---------- entrada: as palavras do título "colam" na tela ---------- */
  requestAnimationFrame(function () { setTimeout(function () { document.documentElement.classList.add("pronto"); }, 120); });

  /* ---------- rastro de patinhas no lugar do cursor ---------- */
  if (FINO && !RM) {
    var PATA = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.5" rx="5.2" ry="4.6"/><ellipse cx="5.8" cy="9.2" rx="2.1" ry="2.7"/><ellipse cx="9.9" cy="5.6" rx="2.1" ry="2.8"/><ellipse cx="14.1" cy="5.6" rx="2.1" ry="2.8"/><ellipse cx="18.2" cy="9.2" rx="2.1" ry="2.7"/></svg>';
    var lx = null, ly = 0, lado = 1;
    addEventListener("pointermove", function (e) {
      if (e.target.closest && e.target.closest("#palco,input,textarea,select,#varal,.pet")) { lx = null; return; }
      if (lx === null) { lx = e.clientX; ly = e.clientY; return; }
      var dx = e.clientX - lx, dy = e.clientY - ly;
      if (Math.hypot(dx, dy) < 40) return;
      var ang = Math.atan2(dy, dx); lado = -lado;
      var p = document.createElement("span");
      p.className = "pata"; p.innerHTML = PATA;
      p.style.transform = "translate(" + (e.clientX - Math.sin(ang) * 8 * lado - 9) + "px," + (e.clientY + Math.cos(ang) * 8 * lado - 9) + "px) rotate(" + (ang * 180 / Math.PI + 90) + "deg)";
      document.body.appendChild(p);
      setTimeout(function () { p.remove(); }, 1200);
      lx = e.clientX; ly = e.clientY;
    }, { passive: true });
  }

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

  /* ---------- produtos pendurados no varal ---------- */
  var svg = window.RITO_svgProduto;
  var IMG = '<image href="img/rito-mark.webp" x="6" y="10" width="88" height="80" preserveAspectRatio="xMidYMid meet"/>';
  var kit = '<svg viewBox="30 92 240 176" aria-hidden="true"><ellipse cx="150" cy="266" rx="110" ry="10" fill="#000" opacity=".12"/><path d="M50 130h200v118q0 10-10 10H60q-10 0-10-10z" fill="#c9a77c"/><path d="M40 108h220v28H40z" fill="#d8b98f"/><path d="M138 108h24v150h-24z" fill="#ef5b0c"/><circle cx="150" cy="104" r="16" fill="none" stroke="#ef5b0c" stroke-width="8"/><rect x="72" y="158" width="58" height="72" rx="6" fill="#fff" opacity=".92"/><image href="img/rito-mark.webp" x="75" y="168" width="52" height="46"/></svg>';
  function corta(str, vb) { return str.replace('viewBox="0 0 600 600"', 'viewBox="' + vb + '"'); }
  var VARAL = [
    { x: 0.12, w: 250, arte: corta(svg("camiseta", "frente", "#1b1b1d", IMG), "60 76 480 490"), t: "Camisetas", s: "frente e costas" },
    { x: 0.31, w: 200, arte: corta(svg("caneca", "frente", "#fdfdfd", IMG), "150 140 370 360"), t: "Canecas", s: "dos dois lados" },
    { x: 0.5, w: 230, arte: corta(svg("ecobag", "frente", "#e9dfcc", IMG), "120 52 360 524"), t: "Ecobags", s: "levam sua marca" },
    { x: 0.69, w: 200, arte: kit, t: "Kits e brindes", s: "para empresas" },
    { x: 0.87, w: 190, ideia: true }
  ];
  var area = $("#varalArea"), fio = $("#varalFio path"), PECAS = [];
  VARAL.forEach(function (v) {
    var el = document.createElement("div");
    el.className = "peca" + (v.ideia ? " peca--ideia" : "");
    el.style.width = v.w + "px";
    el.innerHTML = '<span class="pregador"></span>' + (v.ideia
      ? '<a class="peca__arte" href="#crie">sua ideia<em>aqui</em><small style="font-size:20px;margin-top:10px;display:block">→ abrir o estúdio</small></a>'
      : '<div class="peca__arte">' + v.arte + '</div><div class="etiqueta"><b>' + v.t + "</b><span>" + v.s + "</span></div>");
    area.appendChild(el);
    PECAS.push({ el: el, v: v, a: (Math.random() - 0.5) * 6, vel: 0, cx: 0, top: 0 });
  });
  var AW = 0;
  function fioY(x) { var t = x / AW; return 24 + 280 * t * (1 - t) * 0.5; }
  function montarVaral() {
    AW = area.clientWidth;
    fio.setAttribute("d", "M0 24 Q" + AW / 2 + " " + (24 + 140 * 1) + " " + AW + " 24");
    PECAS.forEach(function (p) {
      p.cx = p.v.x * AW; p.top = fioY(p.cx) - 4;
      p.el.style.left = (p.cx - p.v.w / 2) + "px"; p.el.style.top = p.top + "px";
    });
  }
  montarVaral(); addEventListener("resize", montarVaral);
  var varalVisivel = false, mxAnt = null;
  function balancar() {
    if (!varalVisivel) return;
    var t = performance.now() / 1000;
    PECAS.forEach(function (p, i) {
      p.vel += -p.a * 0.035 - p.vel * 0.05 + Math.sin(t * 1.3 + i * 1.7) * 0.012;
      p.a = Math.max(-28, Math.min(28, p.a + p.vel));
      p.el.style.transform = "rotate(" + p.a.toFixed(2) + "deg)";
    });
    requestAnimationFrame(balancar);
  }
  if (!RM) {
    new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !varalVisivel) { varalVisivel = true; requestAnimationFrame(balancar); } else if (!v) varalVisivel = false; }).observe(area);
    area.addEventListener("pointermove", function (e) {
      var r = area.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (mxAnt !== null) {
        var vx = x - mxAnt;
        PECAS.forEach(function (p) {
          var d = Math.abs(x - p.cx);
          if (d < p.v.w * 0.75 && y > p.top && y < p.top + 420) p.vel += vx * 0.05 * (1 - d / (p.v.w * 0.75));
        });
      }
      mxAnt = x;
    });
    area.addEventListener("pointerleave", function () { mxAnt = null; });
    var yAnt = scrollY;
    addEventListener("scroll", function () { var d = scrollY - yAnt; yAnt = scrollY; if (varalVisivel) PECAS.forEach(function (p, i) { p.vel += d * 0.006 * (i % 2 ? 1 : -1); }); }, { passive: true });
  }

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
