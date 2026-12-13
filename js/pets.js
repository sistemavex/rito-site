/* =========================================================
   RITO & SHELDON — personagens animados do site
   Rito: buldogue francês preto, listra branca na testa, peito branco.
   Sheldon: gato cinza, olhos amarelo-esverdeados.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- desenhos (vista de lado, virados para a direita) ---------- */
  function rito() {
    return '<svg class="pet__svg" viewBox="0 0 230 170" aria-hidden="true">' +
      '<ellipse class="pet__sombra" cx="112" cy="160" rx="72" ry="7"/>' +
      // pernas de trás (ficam atrás do corpo)
      '<g class="perna pt2"><rect x="56" y="104" width="20" height="46" rx="10" fill="#141416"/><ellipse cx="68" cy="148" rx="13" ry="6" fill="#141416"/></g>' +
      '<g class="perna pf2"><rect x="138" y="108" width="18" height="42" rx="9" fill="#141416"/><ellipse cx="150" cy="148" rx="12" ry="6" fill="#f4f1ea"/></g>' +
      '<g class="corpo">' +
        // rabinho
        '<path d="M40 82 q-12 -8 -8 -20" stroke="#1d1d20" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        // corpo
        '<ellipse cx="100" cy="94" rx="64" ry="40" fill="#1d1d20"/>' +
        '<path d="M130 70 q30 6 30 44 q-16 20 -36 12 q10 -26 6 -56z" fill="#f4f1ea"/>' +
        '<ellipse cx="84" cy="74" rx="34" ry="10" fill="#fff" opacity=".07"/>' +
        // cabeça
        '<g class="cabeca">' +
          '<path class="orelha" d="M142 48 L126 0 Q125 -7 133 -3 L170 30z" fill="#1d1d20"/>' +
          '<path d="M144 40 L133 10 L162 31z" fill="#e7a2a6"/>' +
          '<path class="orelha o2" d="M178 34 L188 -8 Q192 -14 197 -6 L206 38z" fill="#1d1d20"/>' +
          '<circle cx="172" cy="62" r="42" fill="#1d1d20"/>' +
          // listra branca na testa
          '<path d="M199 26 q8 2 7 15 q-1 15 1 28 q-5 4 -10 0 q0 -16 -3 -28 q-1 -14 5 -15z" fill="#f4f1ea"/>' +
          // focinho
          '<ellipse cx="200" cy="80" rx="22" ry="17" fill="#2b2b30"/>' +
          '<path d="M186 74 q14 -8 30 0" stroke="#141416" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<ellipse cx="214" cy="68" rx="9" ry="7" fill="#0b0b0c"/><ellipse cx="211" cy="65" rx="3" ry="2" fill="#fff" opacity=".5"/>' +
          '<path class="lingua" d="M196 92 q4 18 14 14 q8 -4 2 -16z" fill="#ec6f86"/>' +
          // olho
          '<circle cx="180" cy="55" r="10" fill="#fff"/><circle class="pupila" cx="184" cy="56" r="6" fill="#111"/><circle cx="186" cy="53" r="2" fill="#fff"/>' +
          '<path d="M169 43 q10 -6 20 0" stroke="#0b0b0c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '</g>' +
      '</g>' +
      // pernas da frente (na frente do corpo)
      '<g class="perna pt1"><rect x="70" y="106" width="22" height="46" rx="11" fill="#1d1d20"/><ellipse cx="83" cy="150" rx="14" ry="6" fill="#1d1d20"/></g>' +
      '<g class="perna pf1"><rect x="148" y="110" width="20" height="42" rx="10" fill="#1d1d20"/><ellipse cx="160" cy="150" rx="13" ry="6" fill="#f4f1ea"/></g>' +
    '</svg>';
  }

  function sheldon() {
    return '<svg class="pet__svg" viewBox="0 0 250 160" aria-hidden="true">' +
      '<ellipse class="pet__sombra" cx="118" cy="150" rx="78" ry="7"/>' +
      '<g class="perna pt2"><rect x="62" y="92" width="14" height="50" rx="7" fill="#5c5d64"/><ellipse cx="71" cy="141" rx="10" ry="5" fill="#5c5d64"/></g>' +
      '<g class="perna pf2"><rect x="150" y="94" width="13" height="48" rx="6.5" fill="#5c5d64"/><ellipse cx="159" cy="141" rx="10" ry="5" fill="#5c5d64"/></g>' +
      '<g class="corpo">' +
        '<path class="rabo" d="M52 82 C20 80 10 50 26 26 C32 18 40 22 36 30 C26 48 32 66 56 70z" fill="#6f7078"/>' +
        '<ellipse cx="110" cy="84" rx="66" ry="30" fill="#73747c"/>' +
        '<ellipse cx="112" cy="100" rx="46" ry="12" fill="#8b8c93" opacity=".55"/>' +
        '<ellipse cx="96" cy="64" rx="40" ry="8" fill="#fff" opacity=".08"/>' +
        '<g class="cabeca">' +
          '<path class="orelha" d="M168 36 L170 2 Q171 -3 176 1 L194 30z" fill="#6f7078"/>' +
          '<path d="M172 30 L173 10 L186 28z" fill="#c99aa0"/>' +
          '<path class="orelha o2" d="M198 30 L214 2 Q218 -2 220 4 L222 40z" fill="#6f7078"/>' +
          '<ellipse cx="196" cy="58" rx="36" ry="32" fill="#77787f"/>' +
          '<ellipse cx="216" cy="72" rx="16" ry="12" fill="#85868c"/>' +
          // olho amarelo-esverdeado
          '<ellipse cx="205" cy="51" rx="12" ry="11" fill="#cfc653"/><ellipse class="pupila" cx="208" cy="51" rx="3.5" ry="9" fill="#15150f"/><circle cx="211" cy="46" r="2.4" fill="#fff"/>' +
          '<path d="M196 41 q10 -5 20 1" stroke="#55565c" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
          '<path d="M226 66 l6 -2 l-2 6z" fill="#3b3a3f"/>' +
          '<path d="M230 72 q-4 6 -10 4" stroke="#3b3a3f" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          '<g stroke="#d9d9dc" stroke-width="1.4" stroke-linecap="round" opacity=".85"><path d="M222 72 l26 -6"/><path d="M222 75 l26 2"/><path d="M220 78 l22 8"/></g>' +
        '</g>' +
      '</g>' +
      '<g class="perna pt1"><rect x="74" y="94" width="15" height="50" rx="7.5" fill="#6a6b73"/><ellipse cx="84" cy="143" rx="11" ry="5" fill="#6a6b73"/></g>' +
      '<g class="perna pf1"><rect x="162" y="96" width="14" height="48" rx="7" fill="#6a6b73"/><ellipse cx="172" cy="143" rx="11" ry="5" fill="#6a6b73"/></g>' +
    '</svg>';
  }

  window.RITO_PETS = { rito: rito, sheldon: sheldon };

  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pet(nome, extra) {
    var el = document.createElement("div");
    el.className = "pet pet--" + nome + (extra ? " " + extra : "");
    el.innerHTML = nome === "rito" ? rito() : sheldon();
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", nome === "rito" ? "Rito, o buldogue" : "Sheldon, o gato");
    function fala() {
      var b = document.createElement("span");
      b.className = "pet__fala";
      b.textContent = nome === "rito" ? "Au!" : "Miau!";
      el.appendChild(b);
      el.classList.remove("pulo"); void el.offsetWidth; el.classList.add("pulo");
      setTimeout(function () { b.remove(); }, 1100);
    }
    el.addEventListener("click", fala);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fala(); } });
    return el;
  }

  /* ---------- 1) pista do topo: perseguição sem fim ---------- */
  function montar(dupla, volta, extra) {
    // ida: Rito persegue o Sheldon (correm para a direita)
    // volta: Sheldon persegue o Rito (correm para a esquerda)
    var dentro = document.createElement("div");
    dentro.className = "dupla__in" + (volta ? " virado" : "");
    if (!volta) { dentro.appendChild(pet("rito", extra)); dentro.appendChild(pet("sheldon", extra)); }
    else { dentro.appendChild(pet("sheldon", extra)); dentro.appendChild(pet("rito", extra)); }
    dupla.innerHTML = "";
    dupla.appendChild(dentro);
  }

  function pista(alvo) {
    if (!alvo) return;
    var dupla = document.createElement("div");
    dupla.className = "dupla" + (RM ? " parados" : " correndo");
    montar(dupla, false);
    alvo.appendChild(dupla);
    if (RM) return;
    var volta = false;
    dupla.addEventListener("animationiteration", function (e) {
      if (e.target !== dupla) return;
      volta = !volta;
      montar(dupla, volta);
    });
  }

  /* ---------- 2) passagem pela tela inteira ao rolar ---------- */
  function passagens() {
    if (RM) return;
    var camada = document.createElement("div");
    camada.className = "passagem";
    camada.setAttribute("aria-hidden", "true");
    document.body.appendChild(camada);
    var ultimo = 0, vez = 0, rodando = false;
    var secoes = document.querySelectorAll("[data-passagem]");
    var vistas = new WeakSet();
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || vistas.has(e.target)) return;
        vistas.add(e.target);
        var agora = Date.now();
        if (rodando || agora - ultimo < 14000) return;
        ultimo = agora; rodando = true; vez++;
        var volta = vez % 2 === 0;
        var d = document.createElement("div");
        d.className = "dupla dupla--rapida" + (volta ? " volta" : "");
        montar(d, volta, "mini");
        camada.appendChild(d);
        d.addEventListener("animationend", function (ev) { if (ev.target !== d) return; d.remove(); rodando = false; });
      });
    }, { threshold: 0.35 });
    secoes.forEach(function (s) { obs.observe(s); });
  }

  /* ---------- 3) rodapé: Sheldon deitado em cima do RITO, Rito olhando ---------- */
  function rodape(alvo) {
    if (!alvo) return;
    var g = pet("sheldon", "deitado");
    var c = pet("rito", "sentado");
    alvo.appendChild(g); alvo.appendChild(c);
  }

  window.RITO_PETS.iniciar = function () {
    pista(document.getElementById("pistaTopo"));
    passagens();
    rodape(document.getElementById("petsRodape"));
  };
})();
