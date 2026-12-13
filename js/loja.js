/* =========================================================
   RITO — LOJA: vitrine, página da peça, sacola e pedido
   pelo WhatsApp. Os dados ficam em js/loja-config.js.
   ========================================================= */
(function () {
  "use strict";
  var C = window.RITO_LOJA;
  if (!C) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var CHAVE = "rito-sacola-v1";
  var sacola = [];
  try { sacola = JSON.parse(localStorage.getItem(CHAVE) || "[]") || []; } catch (e) {}
  var porId = {}; C.produtos.forEach(function (p) { porId[p.id] = p; });
  sacola = sacola.filter(function (i) { return porId[i.id]; });

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function brl(v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
  function preco(p) { return p.preco != null ? brl(p.preco) : "Preço sob consulta"; }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch (e) {} contador(); }

  /* ---------- vitrine ---------- */
  var filtro = "todas";
  var FILTROS = [["todas", "Todas"], ["preta", "Pretas"], ["branca", "Brancas"], ["laranja", "Laranjas"]];
  $("#filtrosLoja").innerHTML = FILTROS.map(function (f) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (f[0] === filtro) + '">' + f[1] + "</button>"; }).join("");
  $("#filtrosLoja").addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    filtro = b.dataset.f;
    [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === b); });
    vitrine();
  });
  function vitrine() {
    var lista = C.produtos.filter(function (p) { return filtro === "todas" || p.tom === filtro; });
    $("#vitrine").innerHTML = lista.map(function (p) {
      var st = p.status === "esgotado" ? '<span class="peca-loja__selo">Esgotada</span>' : p.status === "em-breve" ? '<span class="peca-loja__selo">Em breve</span>' : "";
      return '<a class="peca-loja" href="#peca-' + p.id + '" data-id="' + p.id + '">' +
        '<div class="peca-loja__foto"><img src="' + p.imagens[p.capa || 0] + '" alt="' + esc(p.nome) + '" loading="lazy"><img class="costas" src="' + p.imagens[p.capa ? 0 : 1] + '" alt="" loading="lazy">' + st + '<span class="peca-loja__vire">ver ' + (p.capa ? "frente" : "costas") + '</span></div>' +
        '<div class="peca-loja__info"><h3>' + esc(p.nome) + '</h3><p><span class="bolinha bolinha--' + p.tom + '"></span>' + esc(p.cor) + '</p><b>' + preco(p) + "</b></div></a>";
    }).join("");
  }
  vitrine();

  /* ---------- página da peça (janela) ---------- */
  var modal = $("#peca"), atual = null, tam = null, qtd = 1, voltarFoco = null;
  function abrir(id) {
    var p = porId[id]; if (!p) return;
    atual = p; tam = null; qtd = 1;
    voltarFoco = document.activeElement;
    var pode = p.status === "disponivel";
    $("#pecaCorpo").innerHTML =
      '<div class="peca__galeria"><div class="peca__fotos" id="pecaFotos">' + p.imagens.map(function (src, i) { return '<img src="' + src + '" alt="' + esc(p.nome) + (i ? ", costas" : ", frente") + '">'; }).join("") + "</div>" +
      '<div class="peca__lados"><button type="button" data-lado="0" aria-pressed="true">Frente</button><button type="button" data-lado="1" aria-pressed="false">Costas</button></div></div>' +
      '<div class="peca__dados">' +
        '<p class="selo">' + esc(p.cor) + '</p><h2 id="pecaTitulo">' + esc(p.nome) + "</h2>" +
        '<p class="peca__preco">' + preco(p) + "</p>" +
        '<p class="peca__desc">' + esc(p.descricao) + "</p>" +
        '<span class="lb2">Tamanho</span><div class="tams" id="pecaTams">' + C.tamanhos.map(function (t) { return '<button type="button" data-t="' + t + '" aria-pressed="false">' + t + "</button>"; }).join("") + "</div>" +
        '<p class="aviso-tam" id="avisoTam" hidden>Escolha um tamanho.</p>' +
        '<span class="lb2">Quantidade</span><div class="qtd"><button type="button" data-q="-1" aria-label="Menos uma">−</button><output id="pecaQtd">1</output><button type="button" data-q="1" aria-label="Mais uma">+</button></div>' +
        '<div class="peca__acoes">' +
          (pode ? '<button type="button" class="btn btn--laranja" id="pecaAdd">Colocar na sacola</button><button type="button" class="btn btn--clara" id="pecaJa">Comprar agora pelo WhatsApp</button>'
                : '<p class="peca__desc"><b>' + (p.status === "esgotado" ? "Esgotada no momento." : "Chega em breve.") + "</b> Chama no WhatsApp para saber quando volta.</p>") +
        "</div>" +
        '<button type="button" class="link-peca" id="pecaLink">Copiar link desta peça</button>' +
      "</div>";
    modal.hidden = false; document.body.classList.add("trava");
    requestAnimationFrame(function () { modal.classList.add("aberto"); });
    $("#pecaFechar").focus();
    var fotos = $("#pecaFotos");
    modal.querySelectorAll("[data-lado]").forEach(function (b) {
      b.onclick = function () { fotos.scrollTo({ left: fotos.clientWidth * +b.dataset.lado, behavior: "smooth" }); };
    });
    if (p.capa) requestAnimationFrame(function () { fotos.scrollLeft = fotos.clientWidth * p.capa; });
    fotos.addEventListener("scroll", function () {
      var i = Math.round(fotos.scrollLeft / fotos.clientWidth);
      modal.querySelectorAll("[data-lado]").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.lado === i); });
    }, { passive: true });
    $("#pecaTams").onclick = function (e) {
      var b = e.target.closest("[data-t]"); if (!b) return;
      tam = b.dataset.t; $("#avisoTam").hidden = true;
      [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === b); });
    };
    modal.querySelectorAll("[data-q]").forEach(function (b) {
      b.onclick = function () { qtd = Math.max(1, Math.min(50, qtd + +b.dataset.q)); $("#pecaQtd").textContent = qtd; };
    });
    var add = $("#pecaAdd");
    if (add) add.onclick = function () { if (!temTam()) return; adicionar(p.id, tam, qtd); fechar(); avisar(p); };
    var ja = $("#pecaJa");
    if (ja) ja.onclick = function () { if (!temTam()) return; adicionar(p.id, tam, qtd); fechar(); abrirSacola(); };
    $("#pecaLink").onclick = function () {
      var b = this, url = location.origin + location.pathname + "#peca-" + p.id;
      navigator.clipboard.writeText(url).then(function () { b.textContent = "Link copiado!"; }, function () { b.textContent = url; });
    };
    if (location.hash !== "#peca-" + p.id) history.replaceState(null, "", "#peca-" + p.id);
  }
  function temTam() {
    if (tam) return true;
    $("#avisoTam").hidden = false;
    var t = $("#pecaTams"); t.classList.remove("chacoalha"); void t.offsetWidth; t.classList.add("chacoalha");
    return false;
  }
  function fechar() {
    modal.classList.remove("aberto"); document.body.classList.remove("trava");
    setTimeout(function () { modal.hidden = true; }, 250);
    if (/^#peca-/.test(location.hash)) history.replaceState(null, "", "#loja");
    if (voltarFoco && voltarFoco.focus) voltarFoco.focus({ preventScroll: true });
  }
  $("#vitrine").addEventListener("click", function (e) {
    var a = e.target.closest(".peca-loja"); if (!a) return;
    e.preventDefault(); abrir(a.dataset.id);
  });
  $("#pecaFechar").onclick = fechar;
  modal.addEventListener("click", function (e) { if (e.target === modal) fechar(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (!modal.hidden) fechar(); else if (!gaveta.hidden) fecharSacola(); } });
  function pelaUrl() { var m = location.hash.match(/^#peca-([\w-]+)/); if (m && porId[m[1]]) abrir(m[1]); }
  addEventListener("hashchange", pelaUrl);
  pelaUrl();

  /* ---------- sacola ---------- */
  var gaveta = $("#sacola");
  function adicionar(id, t, q) {
    var item = sacola.find(function (i) { return i.id === id && i.tam === t; });
    if (item) item.qtd = Math.min(50, item.qtd + q); else sacola.push({ id: id, tam: t, qtd: q });
    salvar(); desenharSacola();
  }
  function contador() {
    var n = sacola.reduce(function (s, i) { return s + i.qtd; }, 0);
    document.querySelectorAll(".sacola-n").forEach(function (b) { b.textContent = n; b.hidden = !n; });
  }
  function desenharSacola() {
    var box = $("#sacolaItens");
    if (!sacola.length) {
      box.innerHTML = '<div class="sacola__vazia"><img src="img/pets/rito-sentado.webp" alt=""><p>Sua sacola está vazia.<br>O Rito tá esperando você escolher.</p><a class="btn btn--clara btn--peq" href="#loja" id="irLoja">Ver as camisetas</a></div>';
      $("#irLoja").onclick = fecharSacola;
      $("#sacolaFim").hidden = true; return;
    }
    $("#sacolaFim").hidden = false;
    box.innerHTML = sacola.map(function (i, k) {
      var p = porId[i.id];
      return '<div class="item"><img src="' + p.imagens[p.capa || 0] + '" alt=""><div><b>' + esc(p.nome) + "</b><span>" + esc(p.cor) + " · Tam. " + esc(i.tam) + "</span><span>" + (p.preco != null ? brl(p.preco * i.qtd) : "Preço sob consulta") + '</span></div><div class="item__acoes"><div class="qtd qtd--peq"><button type="button" data-k="' + k + '" data-d="-1" aria-label="Menos uma">−</button><output>' + i.qtd + '</output><button type="button" data-k="' + k + '" data-d="1" aria-label="Mais uma">+</button></div><button type="button" class="tirar" data-tirar="' + k + '">Tirar</button></div></div>';
    }).join("");
    var todos = sacola.every(function (i) { return porId[i.id].preco != null; });
    var total = sacola.reduce(function (s, i) { return s + (porId[i.id].preco || 0) * i.qtd; }, 0);
    $("#sacolaTotal").textContent = todos ? brl(total) : "a confirmar no WhatsApp";
  }
  $("#sacolaItens").addEventListener("click", function (e) {
    var b = e.target.closest("[data-d]"), t = e.target.closest("[data-tirar]");
    if (b) { var i = sacola[+b.dataset.k]; i.qtd += +b.dataset.d; if (i.qtd < 1) sacola.splice(+b.dataset.k, 1); }
    else if (t) sacola.splice(+t.dataset.tirar, 1);
    else return;
    salvar(); desenharSacola();
  });
  function abrirSacola() {
    desenharSacola();
    gaveta.hidden = false; document.body.classList.add("trava");
    requestAnimationFrame(function () { gaveta.classList.add("aberto"); });
    $("#sacolaFechar").focus();
  }
  function fecharSacola() {
    gaveta.classList.remove("aberto"); document.body.classList.remove("trava");
    setTimeout(function () { gaveta.hidden = true; }, 300);
  }
  document.querySelectorAll("[data-sacola]").forEach(function (b) { b.addEventListener("click", abrirSacola); });
  $("#sacolaFechar").onclick = fecharSacola;
  gaveta.addEventListener("click", function (e) { if (e.target === gaveta) fecharSacola(); });
  $("#sPag").innerHTML = C.pagamentos.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("");
  $("#sEnt").innerHTML = C.entregas.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("");
  try { var d = JSON.parse(localStorage.getItem("rito-cliente") || "{}"); ["sNome", "sCidade"].forEach(function (k) { if (d[k]) $("#" + k).value = d[k]; }); } catch (e) {}

  $("#sacolaFim").onsubmit = function (e) {
    e.preventDefault();
    var nome = $("#sNome");
    if (!nome.value.trim()) { nome.focus(); nome.classList.add("erro"); return; }
    nome.classList.remove("erro");
    try { localStorage.setItem("rito-cliente", JSON.stringify({ sNome: nome.value.trim(), sCidade: $("#sCidade").value.trim() })); } catch (er) {}
    var linhas = sacola.map(function (i) {
      var p = porId[i.id];
      return "• " + i.qtd + "x " + p.nome + " (" + p.cor + ", tam. " + i.tam + ")" + (p.preco != null ? " — " + brl(p.preco * i.qtd) : "");
    });
    var todos = sacola.every(function (i) { return porId[i.id].preco != null; });
    var total = sacola.reduce(function (s, i) { return s + (porId[i.id].preco || 0) * i.qtd; }, 0);
    var msg = "Olá, Rito! Quero fazer um pedido da loja:\n\n" + linhas.join("\n") +
      "\n\nTotal: " + (todos ? brl(total) + " (sem frete)" : "a confirmar") +
      "\nNome: " + nome.value.trim() +
      ($("#sCidade").value.trim() ? "\nCidade/bairro: " + $("#sCidade").value.trim() : "") +
      "\nEntrega: " + $("#sEnt").value + "\nPagamento: " + $("#sPag").value +
      ($("#sObs").value.trim() ? "\nObservação: " + $("#sObs").value.trim() : "");
    var url = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg);
    var lk = document.createElement("a");
    lk.href = url; lk.target = "_blank"; lk.rel = "noopener";
    document.body.appendChild(lk); lk.click(); lk.remove();
    $("#sacolaPos").hidden = false;
  };
  $("#limparSacola").onclick = function () { sacola = []; salvar(); desenharSacola(); $("#sacolaPos").hidden = true; fecharSacola(); };

  /* ---------- aviso "foi pra sacola" ---------- */
  var toast = $("#toast"), tt;
  function avisar(p) {
    toast.innerHTML = '<img src="' + p.imagens[p.capa || 0] + '" alt=""><span><b>Foi pra sacola!</b>' + esc(p.nome) + ' · tam. ' + esc(tam) + '</span><button type="button" class="btn btn--peq btn--laranja" data-sacola-toast>Ver sacola</button>';
    toast.hidden = false; toast.classList.remove("sai");
    $("[data-sacola-toast]", toast).onclick = function () { toast.hidden = true; abrirSacola(); };
    clearTimeout(tt); tt = setTimeout(function () { toast.classList.add("sai"); setTimeout(function () { toast.hidden = true; }, 300); }, 3800);
  }

  contador();
})();
