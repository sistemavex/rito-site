/* =========================================================
   RITO — ESTÚDIO "CRIE A SUA"
   Editor com frente/costas, arrastar com mouse ou dedo,
   redimensionar, girar, texto, imagem e prévia em PNG.
   ========================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var MARK = "img/rito-mark.webp";

  /* ---------- produtos (desenhados num quadro de 600 x 600) ---------- */
  var TEE = "M232 86 L150 112 L70 196 Q66 202 72 206 L124 244 Q130 248 134 242 L152 214 L150 528 Q150 540 162 541 Q300 552 438 541 Q450 540 450 528 L448 214 L466 242 Q470 248 476 244 L528 206 Q534 202 530 196 L450 112 L368 86";
  var BAG = "M150 232 L450 232 L462 556 Q300 566 138 556 Z";
  var MUG = "M170 170 L410 170 L410 448 Q410 482 376 482 L204 482 Q170 482 170 448 Z";

  function escuro(hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 < 110;
  }
  function tom(hex, f) {
    var n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) {
      return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
    });
    return "#" + c.map(function (v) { return v.toString(16).padStart(2, "0"); }).join("");
  }

  var P = {
    camiseta: {
      nome: "Camiseta", lados: { frente: "Frente", costas: "Costas" },
      area: { frente: [205, 160, 190, 250], costas: [205, 140, 190, 270] },
      cores: [["#fafafa", "Branca"], ["#1b1b1d", "Preta"], ["#b9b9bd", "Cinza mescla"], ["#efe8da", "Off-white"], ["#ef5b0c", "Laranja"], ["#5f6b4e", "Verde militar"], ["#1f2a44", "Azul marinho"]],
      base: function (lado, cor, id) {
        var gola = lado === "frente" ? "Q300 140 232 86Z" : "Q300 104 232 86Z";
        var dentro = lado === "frente" ? '<path d="M242 89 Q300 104 358 89 Q300 128 242 89Z" fill="' + tom(cor, -0.22) + '"/>' : "";
        var etiqueta = lado === "costas" ? '<rect x="288" y="98" width="24" height="14" rx="2" fill="' + tom(cor, escuro(cor) ? 0.18 : -0.12) + '"/>' : "";
        return '<ellipse cx="300" cy="560" rx="190" ry="14" fill="#000" opacity=".08"/>' +
          '<path d="' + TEE + gola + '" fill="' + cor + '" stroke="' + tom(cor, -0.18) + '" stroke-width="1.5" stroke-linejoin="round"/>' + dentro + etiqueta;
      },
      sobre: function (lado, cor, id) {
        var gola = lado === "frente" ? "M232 86 Q300 140 368 86" : "M232 86 Q300 104 368 86";
        var e = escuro(cor);
        return '<defs><clipPath id="c' + id + '"><path d="' + TEE + (lado === "frente" ? "Q300 140 232 86Z" : "Q300 104 232 86Z") + '"/></clipPath>' +
          '<linearGradient id="g' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="' + (e ? ".07" : ".12") + '"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>' +
          '<filter id="f' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter></defs>' +
          '<g clip-path="url(#c' + id + ')">' +
          '<rect x="60" y="80" width="480" height="480" fill="url(#g' + id + ')"/>' +
          '<g filter="url(#f' + id + ')" fill="none" stroke-linecap="round">' +
          '<path d="M170 236 Q206 320 178 420" stroke="#000" stroke-opacity=".09" stroke-width="12"/>' +
          '<path d="M430 236 Q396 330 424 430" stroke="#000" stroke-opacity=".09" stroke-width="12"/>' +
          '<path d="M215 200 Q240 330 226 470" stroke="#fff" stroke-opacity="' + (e ? ".04" : ".22") + '" stroke-width="16"/></g>' +
          '<path d="M152 120 Q164 170 152 214 M448 120 Q436 170 448 214" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/>' +
          '<path d="M156 516 Q300 530 444 516" stroke="#000" stroke-opacity=".18" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>' +
          '<path d="M82 214 L130 250 M518 214 L470 250" stroke="#000" stroke-opacity=".15" stroke-width="2" fill="none"/></g>' +
          '<path d="' + gola + '" stroke="' + tom(cor, e ? 0.12 : -0.16) + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
      }
    },
    ecobag: {
      nome: "Ecobag", lados: { frente: "Frente", verso: "Verso" },
      area: { frente: [182, 282, 236, 236], verso: [182, 282, 236, 236] },
      cores: [["#e9dfcc", "Algodão cru"], ["#fafafa", "Branca"], ["#1b1b1d", "Preta"], ["#ef5b0c", "Laranja"], ["#5f6b4e", "Verde militar"]],
      base: function (lado, cor) {
        var h = tom(cor, -0.12);
        return '<ellipse cx="300" cy="570" rx="180" ry="12" fill="#000" opacity=".08"/>' +
          '<path d="M236 236 C230 66 370 66 364 236" stroke="' + tom(cor, -0.25) + '" stroke-width="22" fill="none" transform="translate(0 -8)"/>' +
          '<path d="M236 236 C230 78 370 78 364 236" stroke="' + h + '" stroke-width="22" fill="none"/>' +
          '<path d="' + BAG + '" fill="' + cor + '" stroke="' + tom(cor, -0.18) + '" stroke-width="1.5" stroke-linejoin="round"/>';
      },
      sobre: function (lado, cor, id) {
        var e = escuro(cor);
        return '<defs><clipPath id="c' + id + '"><path d="' + BAG + '"/></clipPath>' +
          '<pattern id="t' + id + '" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0h6M0 3h6" stroke="#000" stroke-opacity=".05"/><path d="M0 0v6M3 0v6" stroke="#fff" stroke-opacity="' + (e ? ".03" : ".1") + '"/></pattern>' +
          '<linearGradient id="g' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>' +
          '<filter id="f' + id + '"><feGaussianBlur stdDeviation="8"/></filter></defs>' +
          '<g clip-path="url(#c' + id + ')"><rect x="130" y="220" width="340" height="350" fill="url(#t' + id + ')"/><rect x="130" y="220" width="340" height="350" fill="url(#g' + id + ')"/>' +
          '<path d="M210 250 Q236 400 214 540 M392 250 Q370 400 392 540" stroke="#000" stroke-opacity=".12" stroke-width="12" fill="none" filter="url(#f' + id + ')"/></g>' +
          '<path d="M150 232 L450 232 L451 252 L149 252Z" fill="#000" opacity=".1"/>' +
          '<path d="M152 246 L448 246" stroke="#000" stroke-opacity=".2" stroke-dasharray="4 4"/>' +
          '<g fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.5"><rect x="224" y="234" width="24" height="26"/><path d="M224 234l24 26M248 234l-24 26"/><rect x="352" y="234" width="24" height="26"/><path d="M352 234l24 26M376 234l-24 26"/></g>';
      }
    },
    caneca: {
      nome: "Caneca", lados: { frente: "Frente", verso: "Verso" },
      area: { frente: [200, 215, 180, 210], verso: [220, 215, 180, 210] },
      cores: [["#fdfdfd", "Branca"], ["#1b1b1d", "Preta"], ["#ef5b0c", "Laranja"], ["#f2d16b", "Amarela"], ["#9fc5e8", "Azul claro"]],
      base: function (lado, cor) {
        var g = '<ellipse cx="290" cy="492" rx="150" ry="14" fill="#000" opacity=".1"/>' +
          '<path d="M408 216 C500 214 504 418 408 424" stroke="' + cor + '" stroke-width="34" fill="none" stroke-linecap="round"/>' +
          '<path d="M408 216 C500 214 504 418 408 424" stroke="#000" stroke-opacity=".16" stroke-width="34" fill="none" stroke-linecap="round"/>' +
          '<path d="M414 236 C478 236 480 402 414 406" stroke="#000" stroke-opacity=".12" stroke-width="6" fill="none"/>' +
          '<path d="' + MUG + '" fill="' + cor + '"/>';
        return lado === "verso" ? '<g transform="translate(600 0) scale(-1 1)">' + g + "</g>" : g;
      },
      sobre: function (lado, cor, id) {
        var e = escuro(cor);
        var g = '<defs><clipPath id="c' + id + '"><path d="' + MUG + '"/></clipPath>' +
          '<linearGradient id="g' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".12" stop-color="#fff" stop-opacity="' + (e ? ".14" : ".5") + '"/><stop offset=".26" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".02"/><stop offset=".9" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs>' +
          '<g clip-path="url(#c' + id + ')"><rect x="160" y="160" width="260" height="330" fill="url(#g' + id + ')"/>' +
          '<rect x="206" y="180" width="10" height="290" fill="#fff" opacity="' + (e ? ".1" : ".55") + '"/></g>' +
          '<ellipse cx="290" cy="170" rx="120" ry="22" fill="' + tom(cor, e ? 0.08 : -0.04) + '"/>' +
          '<ellipse cx="290" cy="172" rx="108" ry="16" fill="' + tom(cor, e ? -0.4 : -0.2) + '"/>' +
          '<path d="M182 172 Q290 196 398 172" stroke="#000" stroke-opacity=".12" stroke-width="4" fill="none"/>';
        return lado === "verso" ? '<g transform="translate(600 0) scale(-1 1)">' + g + "</g>" : g;
      }
    }
  };
  window.RITO_PRODUTOS = P;

  var FONTES = {
    bold: { n: "Bold", f: "'Archivo',system-ui,sans-serif", w: 900, st: "125%" },
    marcador: { n: "Marcador", f: "'Permanent Marker',cursive", w: 400 },
    letreiro: { n: "Letreiro", f: "'Bungee',system-ui,sans-serif", w: 400 },
    manuscrita: { n: "Manuscrita", f: "'Caveat',cursive", w: 700 },
    classica: { n: "Clássica", f: "'DM Serif Display',serif", w: 400 }
  };
  var TINTAS = ["#121212", "#ffffff", "#ef5b0c", "#2f5fd0", "#c2185b", "#2e7d32", "#f2c230"];

  var uid = 0;
  function svgProduto(prod, lado, cor, dentroArea) {
    var d = P[prod], id = "p" + (uid++), a = d.area[lado];
    var meio = dentroArea ? '<svg x="' + a[0] + '" y="' + a[1] + '" width="' + a[2] + '" height="' + a[3] + '" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">' + dentroArea + "</svg>" : "";
    return '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">' + d.base(lado, cor, id) + meio + d.sobre(lado, cor, id) + "</svg>";
  }
  window.RITO_svgProduto = svgProduto;

  /* ---------- estado ---------- */
  var palco = $("#palco");
  if (!palco) return;
  var CHAVE = "rito-estudio-v2";
  var S = { prod: "camiseta", lado: "frente", cor: { camiseta: "#fafafa", ecobag: "#e9dfcc", caneca: "#fdfdfd" }, camadas: {} };
  var sel = null, historico = [], ORIG = {};
  try { var salvo = JSON.parse(localStorage.getItem(CHAVE) || "null"); if (salvo && salvo.camadas) S = salvo; } catch (e) {}
  if (!Object.keys(S.camadas).length) {
    S.camadas["camiseta-frente"] = [
      { id: novoId(), tipo: "img", src: MARK, ar: 1.155, x: 0.5, y: 0.34, w: 0.62, r: 0 },
      { id: novoId(), tipo: "txt", txt: "SEGUNDA?\nJÁ?", fonte: "bold", cor: "#121212", x: 0.5, y: 0.8, fs: 0.125, r: -4 }
    ];
  }
  function novoId() { return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function chave() { return S.prod + "-" + S.lado; }
  function lista() { return S.camadas[chave()] || (S.camadas[chave()] = []); }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} }
  function marcar() {
    var copia = {};
    Object.keys(S.camadas).forEach(function (k) { copia[k] = S.camadas[k].map(function (o) { return Object.assign({}, o); }); });
    historico.push(copia); if (historico.length > 40) historico.shift();
    $("#desfazer").disabled = false;
  }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }

  /* ---------- desenho do palco ---------- */
  var area, clip, fantasma;
  function montarPalco() {
    var d = P[S.prod], a = d.area[S.lado], cor = S.cor[S.prod], id = "s" + (uid++);
    palco.innerHTML =
      '<svg class="base" viewBox="0 0 600 600">' + d.base(S.lado, cor, id) + "</svg>" +
      '<div class="area" id="area" style="left:' + a[0] / 6 + "%;top:" + a[1] / 6 + "%;width:" + a[2] / 6 + "%;height:" + a[3] / 6 + '%;container-type:size"><div class="area__clip" id="clip"></div><div class="area__clip" id="fantasma" style="overflow:visible"></div></div>' +
      '<svg class="sobre" viewBox="0 0 600 600">' + d.sobre(S.lado, cor, id) + "</svg>" +
      '<p class="palco__vazio" id="vazio" hidden>Adicione um texto<br>ou uma imagem</p>' +
      '<p class="palco__info">' + d.nome + " · " + d.lados[S.lado] + " · prévia ilustrativa</p>";
    area = $("#area"); clip = $("#clip"); fantasma = $("#fantasma");
    // estampa com leve brilho por cima na caneca e mesclada no tecido
    clip.style.mixBlendMode = S.prod === "caneca" ? "normal" : "multiply";
    if (escuro(cor)) clip.style.mixBlendMode = "normal";
    desenhar();
  }

  function estilo(o) {
    var t = "left:" + o.x * 100 + "%;top:" + o.y * 100 + "%;transform:translate(-50%,-50%) rotate(" + o.r + "deg);";
    if (o.tipo === "txt") { var f = FONTES[o.fonte] || FONTES.bold; t += "font-family:" + f.f + ";font-weight:" + f.w + ";font-stretch:" + (f.st || "100%") + ";font-size:" + o.fs * 100 + "cqw;color:" + o.cor + ";"; }
    else t += "width:" + o.w * 100 + "cqw;aspect-ratio:" + o.ar + ";";
    return t;
  }
  function html(o, fant) {
    var conteudo = o.tipo === "txt" ? esc(o.txt || " ") : '<img src="' + o.src + '" alt="">';
    return '<div class="camada' + (fant && sel === o.id ? " sel" : "") + '" data-id="' + o.id + '" style="' + estilo(o) + (fant ? (o.tipo === "txt" ? "color:transparent;" : "") : "pointer-events:none;") + '">' + (fant && o.tipo === "img" ? '<i style="display:block;width:100%;height:100%"></i>' : conteudo) +
      (fant && sel === o.id ? '<span class="alca alca--tam" data-alca="tam" style="right:-13px;bottom:-13px"></span><span class="alca alca--gira" data-alca="gira" style="left:50%;top:-46px;margin-left:-13px"></span>' : "") + "</div>";
  }
  function desenhar() {
    var L = lista();
    clip.innerHTML = L.map(function (o) { return html(o, false); }).join("");
    fantasma.innerHTML = L.map(function (o) { return html(o, true); }).join("");
    $("#vazio").hidden = L.length > 0;
    area.classList.toggle("limpa", false);
    painelSel(); salvar();
  }
  function atual() { return lista().find(function (o) { return o.id === sel; }); }
  function mover(o) {
    // atualização rápida durante o arraste (sem refazer tudo)
    [clip, fantasma].forEach(function (c, i) {
      var el = c.querySelector('[data-id="' + o.id + '"]');
      if (el) el.style.cssText = estilo(o) + (i ? (o.tipo === "txt" ? "color:transparent;" : "") : "pointer-events:none;");
    });
  }

  /* ---------- arrastar, redimensionar, girar ---------- */
  var acao = null;
  palco.addEventListener("pointerdown", function (e) {
    var alca = e.target.closest("[data-alca]");
    var cam = e.target.closest("#fantasma .camada");
    if (!cam) { if (sel) { sel = null; desenhar(); } return; }
    var id = cam.dataset.id;
    if (sel !== id) { sel = id; desenhar(); cam = fantasma.querySelector('[data-id="' + id + '"]'); alca = null; }
    var o = atual(); if (!o) return;
    marcar();
    var r = area.getBoundingClientRect();
    var cx = r.left + o.x * r.width, cy = r.top + o.y * r.height;
    acao = { tipo: alca ? alca.dataset.alca : "move", o: o, r: r, px: e.clientX, py: e.clientY, x0: o.x, y0: o.y,
      d0: Math.hypot(e.clientX - cx, e.clientY - cy) || 1, s0: o.tipo === "txt" ? o.fs : o.w,
      a0: Math.atan2(e.clientY - cy, e.clientX - cx), r0: o.r, cx: cx, cy: cy };
    palco.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  palco.addEventListener("pointermove", function (e) {
    if (!acao) return;
    var a = acao, o = a.o;
    if (a.tipo === "move") {
      o.x = Math.max(-0.2, Math.min(1.2, a.x0 + (e.clientX - a.px) / a.r.width));
      o.y = Math.max(-0.2, Math.min(1.2, a.y0 + (e.clientY - a.py) / a.r.height));
      // ímã no centro
      if (Math.abs(o.x - 0.5) < 0.02) o.x = 0.5;
    } else if (a.tipo === "tam") {
      var k = Math.hypot(e.clientX - a.cx, e.clientY - a.cy) / a.d0;
      if (o.tipo === "txt") o.fs = Math.max(0.03, Math.min(0.8, a.s0 * k));
      else o.w = Math.max(0.08, Math.min(2, a.s0 * k));
    } else {
      var ang = a.r0 + (Math.atan2(e.clientY - a.cy, e.clientX - a.cx) - a.a0) * 180 / Math.PI;
      ang = ((ang % 360) + 540) % 360 - 180;
      [0, 90, -90, 180, -180].forEach(function (s) { if (Math.abs(ang - s) < 4) ang = s; });
      o.r = Math.round(ang);
    }
    mover(o);
  });
  function solta() { if (acao) { acao = null; desenhar(); } }
  palco.addEventListener("pointerup", solta);
  palco.addEventListener("pointercancel", solta);
  // roda do mouse muda o tamanho do selecionado
  palco.addEventListener("wheel", function (e) {
    var o = atual(); if (!o || !e.target.closest("#fantasma .camada")) return;
    e.preventDefault();
    var k = e.deltaY < 0 ? 1.06 : 0.94;
    if (o.tipo === "txt") o.fs = Math.max(0.03, Math.min(0.8, o.fs * k)); else o.w = Math.max(0.08, Math.min(2, o.w * k));
    mover(o); clearTimeout(palco._t); palco._t = setTimeout(desenhar, 250);
  }, { passive: false });
  // teclado
  document.addEventListener("keydown", function (e) {
    var o = atual(); if (!o) return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    var p = e.shiftKey ? 0.05 : 0.01, m = { ArrowLeft: [-p, 0], ArrowRight: [p, 0], ArrowUp: [0, -p], ArrowDown: [0, p] }[e.key];
    if (m) { e.preventDefault(); marcar(); o.x += m[0]; o.y += m[1]; desenhar(); }
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); apagar(); }
  });

  /* ---------- painel ---------- */
  function abas() {
    $("#abasProd").innerHTML = Object.keys(P).map(function (k) { return '<button type="button" class="aba" data-p="' + k + '" aria-pressed="' + (S.prod === k) + '">' + P[k].nome + "</button>"; }).join("");
    var L = P[S.prod].lados;
    $("#abasLado").innerHTML = Object.keys(L).map(function (k) { return '<button type="button" data-l="' + k + '" aria-pressed="' + (S.lado === k) + '">' + L[k] + "</button>"; }).join("");
    $("#coresProd").innerHTML = P[S.prod].cores.map(function (c) { return '<button type="button" data-c="' + c[0] + '" style="background:' + c[0] + '" title="' + c[1] + '" aria-label="' + c[1] + '" aria-pressed="' + (S.cor[S.prod] === c[0]) + '"></button>'; }).join("");
    var nomeCor = (P[S.prod].cores.find(function (c) { return c[0] === S.cor[S.prod]; }) || [0, ""])[1];
    $("#nomeCor").textContent = nomeCor;
  }
  $("#abasProd").addEventListener("click", function (e) {
    var b = e.target.closest("[data-p]"); if (!b) return;
    S.prod = b.dataset.p; S.lado = Object.keys(P[S.prod].lados)[0]; sel = null; abas(); montarPalco();
  });
  $("#abasLado").addEventListener("click", function (e) {
    var b = e.target.closest("[data-l]"); if (!b) return;
    S.lado = b.dataset.l; sel = null; abas(); montarPalco();
  });
  $("#coresProd").addEventListener("click", function (e) {
    var b = e.target.closest("[data-c]"); if (!b) return;
    var antes = S.cor[S.prod], depois = b.dataset.c;
    S.cor[S.prod] = depois;
    // texto preto em peça escura vira branco (e vice-versa), só se o usuário não mudou
    if (escuro(depois) !== escuro(antes)) Object.keys(P[S.prod].lados).forEach(function (l) {
      (S.camadas[S.prod + "-" + l] || []).forEach(function (o) {
        if (o.tipo === "txt" && o.cor === (escuro(depois) ? "#121212" : "#ffffff")) o.cor = escuro(depois) ? "#ffffff" : "#121212";
      });
    });
    abas(); montarPalco();
  });

  function adicionar(o) { marcar(); lista().push(o); sel = o.id; desenhar(); }
  $("#addTexto").onclick = function () {
    adicionar({ id: novoId(), tipo: "txt", txt: "Seu texto", fonte: "bold", cor: escuro(S.cor[S.prod]) ? "#ffffff" : "#121212", x: 0.5, y: 0.5, fs: 0.14, r: 0 });
    setTimeout(function () { var t = $("#selTexto"); if (t) { t.focus(); t.select(); } }, 30);
  };
  $("#addRito").onclick = function () { adicionar({ id: novoId(), tipo: "img", src: MARK, ar: 1.155, x: 0.5, y: 0.5, w: 0.6, r: 0 }); };
  $("#addImg").onclick = function () { $("#arquivo").click(); };
  $("#arquivo").onchange = function (e) {
    var f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { aviso("Use uma imagem PNG, JPG ou WEBP."); return; }
    var url = URL.createObjectURL(f), im = new Image();
    im.onload = function () {
      var o = { id: novoId(), tipo: "img", src: "", ar: im.width / im.height, x: 0.5, y: 0.5, w: 0.7, r: 0, nome: f.name, fundo: false };
      if (o.ar < 0.75) o.w = 0.7 * o.ar / 0.75;
      ORIG[o.id] = im;
      o.src = processar(im, false);
      adicionar(o);
      URL.revokeObjectURL(url);
    };
    im.onerror = function () { aviso("Não consegui abrir esse arquivo."); };
    im.src = url;
  };
  function processar(im, tirarFundo) {
    var m = 1200, k = Math.min(1, m / Math.max(im.width, im.height));
    var c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    var g = c.getContext("2d"); g.drawImage(im, 0, 0, c.width, c.height);
    if (tirarFundo) {
      var d = g.getImageData(0, 0, c.width, c.height), a = d.data;
      for (var i = 0; i < a.length; i += 4) { var v = Math.min(a[i], a[i + 1], a[i + 2]); if (v > 235) a[i + 3] = 0; else if (v > 205) a[i + 3] = Math.min(a[i + 3], (235 - v) * 8.5); }
      g.putImageData(d, 0, 0);
    }
    return c.toDataURL(tirarFundo ? "image/png" : (/png|webp/.test(im.src) ? "image/png" : "image/png"));
  }
  function aviso(t) { var n = $("#avisoEst"); n.textContent = t; n.hidden = false; clearTimeout(n._t); n._t = setTimeout(function () { n.hidden = true; }, 4000); }

  function painelSel() {
    var o = atual(), box = $("#painelSel");
    if (!o) { box.innerHTML = '<p class="sem-sel">Toque num elemento da peça para editar. Arraste para mover, use a bolinha laranja do canto para mudar o tamanho e a de cima para girar.</p>'; return; }
    var comuns = '<div class="linha" style="margin-top:14px"><button type="button" class="mini-btn" data-a="centro">Centralizar</button><button type="button" class="mini-btn" data-a="reto">Desentortar</button><button type="button" class="mini-btn" data-a="dup">Duplicar</button><button type="button" class="mini-btn" data-a="frente">Trazer pra frente</button><button type="button" class="mini-btn perigo" data-a="apagar">Apagar</button></div>' +
      '<label class="lb" for="selTam">Tamanho</label><input type="range" id="selTam" min="3" max="' + (o.tipo === "txt" ? 80 : 200) + '" value="' + Math.round((o.tipo === "txt" ? o.fs : o.w) * 100) + '" style="width:100%;accent-color:var(--or);height:32px">';
    if (o.tipo === "txt") {
      box.innerHTML = '<label class="lb" for="selTexto" style="margin-top:0">Texto (Enter quebra a linha)</label><textarea id="selTexto" class="campo" rows="2" style="padding:12px 14px;min-height:64px;resize:vertical">' + esc(o.txt) + "</textarea>" +
        '<label class="lb" for="selFonte">Letra</label><select id="selFonte" class="campo">' + Object.keys(FONTES).map(function (k) { return '<option value="' + k + '"' + (o.fonte === k ? " selected" : "") + ">" + FONTES[k].n + "</option>"; }).join("") + "</select>" +
        '<span class="lb">Cor do texto</span><div class="cores" id="selCores">' + TINTAS.map(function (c) { return '<button type="button" data-t="' + c + '" style="background:' + c + '" aria-label="Cor ' + c + '" aria-pressed="' + (o.cor === c) + '"></button>'; }).join("") + "</div>" + comuns;
      var ta = $("#selTexto");
      ta.addEventListener("focus", marcar, { once: true });
      ta.oninput = function () { o.txt = ta.value; mover(o); var c = clip.querySelector('[data-id="' + o.id + '"]'), f = fantasma.querySelector('[data-id="' + o.id + '"]'); if (c) c.textContent = o.txt || " "; if (f) { f.firstChild && f.firstChild.nodeType === 3 ? (f.firstChild.nodeValue = o.txt || " ") : null; } salvar(); };
      ta.onblur = desenhar;
      $("#selFonte").onchange = function (e) { marcar(); o.fonte = e.target.value; desenhar(); };
      $("#selCores").onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b) return; marcar(); o.cor = b.dataset.t; desenhar(); };
    } else {
      var pode = !!ORIG[o.id];
      box.innerHTML = '<p class="nota" style="margin:0">' + (o.src === MARK ? "Buldogue da Rito" : esc(o.nome || "Imagem enviada")) + "</p>" +
        (o.src !== MARK ? '<label class="chk"><input type="checkbox" id="selFundo"' + (o.fundo ? " checked" : "") + (pode ? "" : " disabled") + '> Tirar fundo branco da imagem' + (pode ? "" : " (envie a imagem de novo)") + "</label>" : "") + comuns;
      var cb = $("#selFundo");
      if (cb) cb.onchange = function () { marcar(); o.fundo = cb.checked; o.src = processar(ORIG[o.id], o.fundo); desenhar(); };
    }
    var tam = $("#selTam");
    tam.addEventListener("pointerdown", marcar, { once: true });
    tam.oninput = function () { var v = tam.value / 100; if (o.tipo === "txt") o.fs = v; else o.w = v; mover(o); };
    tam.onchange = function () { desenhar(); };
    box.querySelectorAll("[data-a]").forEach(function (b) {
      b.onclick = function () {
        var a = b.dataset.a, L = lista();
        if (a === "apagar") return apagar();
        marcar();
        if (a === "centro") { o.x = 0.5; o.y = 0.5; }
        if (a === "reto") o.r = 0;
        if (a === "dup") { var n = Object.assign({}, o, { id: novoId(), x: o.x + 0.06, y: o.y + 0.06 }); if (ORIG[o.id]) ORIG[n.id] = ORIG[o.id]; L.push(n); sel = n.id; }
        if (a === "frente") { L.splice(L.indexOf(o), 1); L.push(o); }
        desenhar();
      };
    });
  }
  function apagar() { var L = lista(), o = atual(); if (!o) return; marcar(); L.splice(L.indexOf(o), 1); sel = null; desenhar(); }

  $("#desfazer").onclick = function () {
    var h = historico.pop(); if (!h) return;
    S.camadas = h; sel = null; desenhar();
    $("#desfazer").disabled = !historico.length;
  };
  $("#limpar").onclick = function () { if (!lista().length) return; marcar(); S.camadas[chave()] = []; sel = null; desenhar(); };

  /* ---------- prévia em PNG (frente + costas) ---------- */
  function svgImagem(str) {
    return new Promise(function (ok, erro) {
      var im = new Image(); im.onload = function () { ok(im); }; im.onerror = erro;
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
    });
  }
  function carregar(src) { return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src; }); }

  async function desenharLado(g, prod, lado, ox, T) {
    var d = P[prod], cor = S.cor[prod], k = T / 600, a = d.area[lado], id = "x" + (uid++);
    g.fillStyle = "#f4f2ee"; g.fillRect(ox, 0, T, T);
    var base = await svgImagem('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="' + T + '" height="' + T + '">' + d.base(lado, cor, id) + "</svg>");
    g.drawImage(base, ox, 0, T, T);
    var ax = ox + a[0] * k, ay = a[1] * k, aw = a[2] * k, ah = a[3] * k;
    var L = S.camadas[prod + "-" + lado] || [];
    g.save(); g.beginPath(); g.rect(ax, ay, aw, ah); g.clip();
    if (!escuro(cor) && prod !== "caneca") g.globalCompositeOperation = "multiply";
    for (var i = 0; i < L.length; i++) {
      var o = L[i];
      g.save(); g.translate(ax + o.x * aw, ay + o.y * ah); g.rotate(o.r * Math.PI / 180);
      if (o.tipo === "txt") {
        var f = FONTES[o.fonte] || FONTES.bold, px = o.fs * aw;
        try { await document.fonts.load(f.w + " " + Math.round(px) + "px " + f.f.split(",")[0]); } catch (e) {}
        g.font = f.w + " " + px + "px " + f.f; if ("fontStretch" in g) g.fontStretch = f.st ? "expanded" : "normal";
        g.fillStyle = o.cor; g.textAlign = "center"; g.textBaseline = "middle";
        var linhas = (o.txt || "").split("\n"), lh = px;
        linhas.forEach(function (t, j) { g.fillText(t, 0, (j - (linhas.length - 1) / 2) * lh); });
      } else {
        var im = await carregar(o.src); if (im) { var w = o.w * aw, h = w / o.ar; var r = Math.min(w / im.width, h / im.height); g.drawImage(im, -im.width * r / 2, -im.height * r / 2, im.width * r, im.height * r); }
      }
      g.restore();
    }
    g.restore();
    var sobre = await svgImagem('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="' + T + '" height="' + T + '">' + d.sobre(lado, cor, id) + "</svg>");
    g.drawImage(sobre, ox, 0, T, T);
    g.fillStyle = "#6f6b64"; g.font = "700 26px Archivo, sans-serif"; g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillText(d.lados[lado], ox + 28, T - 28);
  }
  async function gerarPrevia() {
    var T = 900, lados = Object.keys(P[S.prod].lados), c = document.createElement("canvas");
    c.width = T * lados.length + 20 * (lados.length - 1); c.height = T + 90;
    var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    for (var i = 0; i < lados.length; i++) await desenharLado(g, S.prod, lados[i], i * (T + 20), T);
    g.fillStyle = "#121212"; g.font = "800 30px Archivo, sans-serif"; g.textAlign = "left"; g.fillText("RITO · " + P[S.prod].nome + " · prévia ilustrativa", 28, T + 58);
    g.textAlign = "right"; g.fillStyle = "#ef5b0c"; g.fillText("ritostudio.shop", c.width - 28, T + 58);
    return c;
  }
  async function baixar() {
    var b = $("#baixar"), txt = b.textContent; b.textContent = "Gerando…"; b.disabled = true;
    try {
      var c = await gerarPrevia();
      var a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "rito-previa-" + S.prod + ".png";
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) { aviso("Não deu para gerar a imagem neste navegador."); }
    b.textContent = txt; b.disabled = false;
  }
  $("#baixar").onclick = baixar;

  $("#pedir").onclick = function () {
    var d = P[S.prod], nomeCor = (d.cores.find(function (c) { return c[0] === S.cor[S.prod]; }) || [0, S.cor[S.prod]])[1];
    var partes = Object.keys(d.lados).map(function (l) {
      var L = S.camadas[S.prod + "-" + l] || [];
      if (!L.length) return d.lados[l] + ": sem estampa";
      return d.lados[l] + ": " + L.map(function (o) { return o.tipo === "txt" ? '"' + o.txt.replace(/\n/g, " ") + '" (letra ' + FONTES[o.fonte].n.toLowerCase() + ")" : (o.src === MARK ? "buldogue da Rito" : "imagem própria"); }).join(" + ");
    });
    var prop = L0();
    function L0() { return Object.keys(d.lados).some(function (l) { return (S.camadas[S.prod + "-" + l] || []).some(function (o) { return o.tipo === "img" && o.src !== MARK; }); }); }
    $("#fProd").value = { camiseta: "Camisetas", ecobag: "Ecobags", caneca: "Canecas" }[S.prod];
    $("#fMsg").value = "Montei no site: " + d.nome.toLowerCase() + " " + nomeCor.toLowerCase() + ".\n" + partes.join("\n") + "\nVou mandar a imagem da prévia" + (prop ? " e os arquivos originais" : "") + " pelo WhatsApp.";
    baixar();
    $("#contato").scrollIntoView();
    setTimeout(function () { var n = $("#fNome"); if (n) n.focus({ preventScroll: true }); }, 800);
  };

  /* ---------- início ---------- */
  abas(); montarPalco();
  if (historico.length === 0) $("#desfazer").disabled = true;
  // fontes chegam depois: redesenha para medir certo
  if (document.fonts) document.fonts.ready.then(desenhar);
})();
