/* =========================================================
   RITO & SHELDON — mascotes animados do site
   Ilustrações em img/pets/ (corrida em 2 quadros, Rito
   sentado e Sheldon dormindo). A animação é feita aqui e
   no css/rito.css.
   ========================================================= */
(function () {
  "use strict";
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IMG = "img/pets/";

  // pré-carrega os quadros para a corrida não piscar
  ["rito-corre-1", "rito-corre-2", "sheldon-corre-1", "sheldon-corre-2"].forEach(function (n) { var i = new Image(); i.src = IMG + n + ".webp"; });

  function balao(el, txt) {
    var b = document.createElement("span");
    b.className = "pet__fala"; b.textContent = txt;
    el.appendChild(b);
    setTimeout(function () { b.remove(); }, 1300);
  }
  function clicavel(el, rotulo, acao) {
    el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", rotulo);
    el.addEventListener("click", acao);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); acao(); } });
  }

  /* corredor: dois quadros que se alternam + pulo do corpo */
  function corredor(nome, extra) {
    var el = document.createElement("div");
    el.className = "pet pet--" + nome + (extra ? " " + extra : "");
    el.innerHTML = '<div class="pet__corpo"><img class="q1" src="' + IMG + nome + '-corre-1.webp" alt="" draggable="false"><img class="q2" src="' + IMG + nome + '-corre-2.webp" alt="" draggable="false"></div><i class="pet__sombra"></i>';
    clicavel(el, nome === "rito" ? "Rito, o buldogue" : "Sheldon, o gato", function () {
      balao(el, nome === "rito" ? "Au! Au!" : "Miau!");
      el.classList.remove("pulo"); void el.offsetWidth; el.classList.add("pulo");
    });
    return el;
  }

  function montar(dupla, volta, extra) {
    // ida: o Rito persegue o Sheldon (para a direita) · volta: o Sheldon persegue o Rito
    var dentro = document.createElement("div");
    dentro.className = "dupla__in" + (volta ? " virado" : "");
    var a = corredor(volta ? "sheldon" : "rito", extra), b = corredor(volta ? "rito" : "sheldon", extra);
    a.classList.add("cacador"); b.classList.add("fujao");
    dentro.appendChild(a); dentro.appendChild(b);
    dupla.innerHTML = ""; dupla.appendChild(dentro);
  }

  /* 1) topo: perseguição sem fim, com pulos e falas no meio */
  function pista(alvo) {
    if (!alvo) return;
    var dupla = document.createElement("div");
    dupla.className = "dupla" + (RM ? " parados" : " correndo");
    montar(dupla, false);
    alvo.appendChild(dupla);
    if (RM) return;
    // O sentido sai do relógio da própria animação (ida nas voltas pares,
    // volta nas ímpares). Antes dependia do evento de fim de volta, que o
    // navegador pula quando a aba fica em segundo plano: aí eles corriam de costas.
    var volta = false;
    function confere() {
      var an = dupla.getAnimations ? dupla.getAnimations().filter(function (a) { return a.animationName === "corre"; })[0] : null;
      if (!an || an.currentTime == null) return;
      var dur = an.effect.getTiming().duration;
      var agora = Math.floor(an.currentTime / dur) % 2 === 1;
      if (agora !== volta) { volta = agora; montar(dupla, volta); }
    }
    setInterval(confere, 100);
    document.addEventListener("visibilitychange", confere);
    setInterval(function () {
      if (document.hidden) return;
      var f = dupla.querySelector(".fujao"), c = dupla.querySelector(".cacador");
      if (!f || !c) return;
      var r = Math.random();
      if (r < 0.4) { f.classList.remove("salto"); void f.offsetWidth; f.classList.add("salto"); }
      else if (r < 0.72) balao(c, c.classList.contains("pet--rito") ? "Au!" : "Fsss!");
      else balao(f, f.classList.contains("pet--rito") ? "Socorro!" : "Miau!");
    }, 2600);
  }

  /* 2) passagem pela tela ao rolar */
  function passagens() {
    if (RM) return;
    var camada = document.createElement("div");
    camada.className = "passagem"; camada.setAttribute("aria-hidden", "true");
    document.body.appendChild(camada);
    var ultimo = 0, vez = 0, rodando = false, vistas = new WeakSet();
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || vistas.has(e.target)) return;
        vistas.add(e.target);
        if (rodando || Date.now() - ultimo < 14000) return;
        ultimo = Date.now(); rodando = true; vez++;
        var volta = vez % 2 === 0, d = document.createElement("div");
        d.className = "dupla dupla--rapida" + (volta ? " volta" : "");
        montar(d, volta, "mini");
        camada.appendChild(d);
        d.addEventListener("animationend", function (ev) { if (ev.target !== d) return; d.remove(); rodando = false; });
      });
    }, { threshold: 0.35 });
    document.querySelectorAll("[data-passagem]").forEach(function (s) { obs.observe(s); });
  }

  /* 3) Rito sentado no contato: se inclina para o lado do mouse e fica animado quando ele chega perto */
  function vigia(alvo) {
    if (!alvo) return;
    var el = document.createElement("div");
    el.className = "pet pet--sentado";
    el.innerHTML = '<div class="pet__corpo"><img src="' + IMG + 'rito-sentado.webp" alt="" draggable="false"></div><i class="pet__sombra"></i>';
    alvo.appendChild(el);
    var corpo = el.querySelector(".pet__corpo");
    if (!RM) addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, d = Math.hypot(dx, e.clientY - cy);
      corpo.style.setProperty("--incl", Math.max(-8, Math.min(8, dx / 60)) + "deg");
      el.classList.toggle("perto", d < 220);
    }, { passive: true });
    clicavel(el, "Rito, de olho no seu pedido", function () {
      balao(el, ["Au!", "Cadê o pedido?", "Hehe", "Au au!", "Manda logo!"][Math.random() * 5 | 0]);
      el.classList.remove("feliz"); void el.offsetWidth; el.classList.add("feliz");
    });
  }

  /* 4) Sheldon dormindo em cima do RITO */
  function soneca(alvo) {
    if (!alvo) return;
    var el = document.createElement("div");
    el.className = "pet pet--dorme";
    el.innerHTML = '<div class="pet__corpo"><img src="' + IMG + 'sheldon-dorme.webp" alt="" draggable="false"></div><span class="zzz" aria-hidden="true"><b>z</b><b>z</b><b>Z</b></span>';
    alvo.appendChild(el);
    var t;
    clicavel(el, "Sheldon dormindo", function () {
      el.classList.add("acorda");
      balao(el, ["Mrrr... me deixa dormir", "Zzz... só mais 5 minutos", "Miau... (ronc)"][Math.random() * 3 | 0]);
      clearTimeout(t); t = setTimeout(function () { el.classList.remove("acorda"); }, 1800);
    });
  }

  window.RITO_PETS = {
    iniciar: function () {
      pista(document.getElementById("pistaTopo"));
      passagens();
      vigia(document.getElementById("ritoVigia"));
      soneca(document.getElementById("petsRodape"));
    }
  };
})();
