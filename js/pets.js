/* =========================================================
   RITO & SHELDON — mascotes animados do site
   Rito: buldogue francês preto, listra branca na testa,
         peito e dedinhos brancos, coleira laranja.
   Sheldon: gato cinza liso, olhos amarelo-esverdeados.
   ========================================================= */
(function () {
  "use strict";
  var n = 0;
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function grad(i) {
    return '<defs>' +
      '<radialGradient id="rb' + i + '" cx="42%" cy="28%" r="78%"><stop offset="0" stop-color="#4a4a52"/><stop offset=".5" stop-color="#1f1f24"/><stop offset="1" stop-color="#0c0c0e"/></radialGradient>' +
      '<radialGradient id="rh' + i + '" cx="38%" cy="30%" r="72%"><stop offset="0" stop-color="#55555e"/><stop offset=".55" stop-color="#222227"/><stop offset="1" stop-color="#0e0e10"/></radialGradient>' +
      '<linearGradient id="wf' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6d0c5"/></linearGradient>' +
      '<linearGradient id="pk' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b9be"/><stop offset="1" stop-color="#c47781"/></linearGradient>' +
      '<radialGradient id="rg' + i + '" cx="45%" cy="28%" r="80%"><stop offset="0" stop-color="#a3a4ac"/><stop offset=".55" stop-color="#787980"/><stop offset="1" stop-color="#55565d"/></radialGradient>' +
      '<radialGradient id="rc' + i + '" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#aeafb6"/><stop offset=".6" stop-color="#7d7e86"/><stop offset="1" stop-color="#5a5b62"/></radialGradient>' +
      '<radialGradient id="ol' + i + '" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#e9e27a"/><stop offset="1" stop-color="#b7ad3a"/></radialGradient>' +
      "</defs>";
  }

  /* ---------- Rito correndo (de lado) ---------- */
  function ritoCorre() {
    var i = ++n;
    return '<svg class="pet__svg" viewBox="0 0 270 190" aria-hidden="true">' + grad(i) +
      '<ellipse class="pet__sombra" cx="132" cy="180" rx="92" ry="7"/>' +
      '<g class="tras longe"><path d="M80 110 C68 124 68 146 74 164 q3 8 13 8 h10 q5 0 2 -6 q-8 -10 -2 -30 C100 124 98 112 80 110Z" fill="#0b0b0d"/></g>' +
      '<g class="frente longe"><path d="M162 118 C158 134 158 150 160 164 q1 7 9 7 h11 q5 0 3 -5 q-8 -6 -6 -24 C178 128 174 120 162 118Z" fill="#0b0b0d"/><path d="M160 166 q8 -3 18 0 q3 3 0 5 h-15 q-4 -2 -3 -5z" fill="#bdb6aa"/></g>' +
      '<g class="tronco">' +
        '<path class="rabo" d="M64 96 C54 92 50 84 54 78 C58 74 64 80 66 86Z" fill="url(#rb' + i + ')"/>' +
        '<path d="M62 100 C58 70 94 56 132 58 C164 60 184 72 190 92 C196 114 180 132 150 136 C118 140 88 138 72 128 C64 122 62 110 62 100Z" fill="url(#rb' + i + ')"/>' +
        '<path d="M82 66 C106 56 142 56 168 64" stroke="#74747e" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<path d="M98 72 l7 -3 M114 68 l7 -3 M130 66 l7 -2 M146 68 l7 -1 M90 84 l6 -2 M106 80 l6 -2" stroke="#5a5a63" stroke-width="2" opacity=".5" stroke-linecap="round"/>' +
        '<path d="M162 80 C182 86 190 108 178 126 C170 136 152 136 148 128 C156 112 158 96 162 80Z" fill="url(#wf' + i + ')"/>' +
        '<path d="M166 92 l4 4 M170 104 l4 3 M164 116 l4 2" stroke="#bdb5a8" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M102 132 C122 136 142 134 152 130" stroke="#000" stroke-opacity=".35" stroke-width="2" fill="none"/>' +
        '<g class="tras perto"><path d="M72 102 C58 116 60 140 66 160 q3 8 13 8 h12 q6 0 3 -6 q-10 -12 -3 -32 C98 116 94 100 72 102Z" fill="url(#rb' + i + ')"/><path d="M70 112 C66 122 66 134 70 144" stroke="#6b6b74" stroke-width="2.5" opacity=".5" fill="none" stroke-linecap="round"/></g>' +
        '<g class="frente perto"><path d="M158 116 C152 132 154 150 156 164 q1 7 9 7 h13 q6 0 3 -5 q-9 -6 -6 -26 C176 124 170 114 158 116Z" fill="url(#rb' + i + ')"/><path d="M157 164 q9 -4 21 0 q4 4 0 7 h-18 q-5 -2 -3 -7z" fill="url(#wf' + i + ')"/><path d="M164 166 v4 M170 166 v4" stroke="#bdb5a8" stroke-width="1.4"/></g>' +
        '<path d="M174 70 C180 86 190 96 202 100" stroke="#ef5b0c" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<circle class="medalha" cx="197" cy="106" r="5.5" fill="#f2c230" stroke="#b98d12" stroke-width="1.5"/>' +
        '<g class="cabeca">' +
          '<path class="orelha longe" d="M208 30 C208 12 214 -6 224 -6 C234 -4 234 16 226 34Z" fill="#141416"/>' +
          '<path d="M170 58 C166 30 190 14 214 16 C240 18 256 36 254 58 C252 82 232 96 210 96 C186 96 172 82 170 58Z" fill="url(#rh' + i + ')"/>' +
          '<g class="orelha perto"><path d="M178 40 C166 24 162 2 170 -6 C180 -10 198 14 202 30Z" fill="url(#rb' + i + ')"/><path d="M180 34 C172 22 170 6 174 0 C182 4 192 18 196 28Z" fill="url(#pk' + i + ')"/></g>' +
          '<path d="M216 18 C224 18 228 30 226 44 C224 54 232 60 240 62 C234 70 220 68 214 58 C208 46 208 28 216 18Z" fill="url(#wf' + i + ')"/>' +
          '<path d="M228 58 C246 54 262 62 262 76 C262 90 248 98 232 94 C220 90 218 64 228 58Z" fill="#27272c"/>' +
          '<path d="M236 70 q8 -3 16 1" stroke="#000" stroke-width="2" opacity=".45" fill="none" stroke-linecap="round"/>' +
          '<path d="M250 60 c7 -3 14 1 13 7 c-1 6 -9 7 -13 4 c-4 -3 -3 -9 0 -11z" fill="#0a0a0b"/><ellipse cx="254" cy="62" rx="3.2" ry="1.6" fill="#fff" opacity=".55"/>' +
          '<path d="M248 80 q-8 8 -20 6" stroke="#0a0a0b" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
          '<g class="lingua"><path d="M240 84 C240 100 249 108 255 101 C259 95 253 86 246 84Z" fill="#ec6f86"/><path d="M247 88 v10" stroke="#c94d66" stroke-width="1.5"/></g>' +
          '<path d="M224 86 C232 98 248 100 256 94" stroke="#000" stroke-opacity=".35" stroke-width="3" fill="none"/>' +
          '<g class="olho"><circle cx="208" cy="50" r="11.5" fill="#f3efe6"/><circle class="iris" cx="211" cy="51" r="8.5" fill="#3a2618"/><circle cx="212" cy="51" r="4.6" fill="#050505"/><circle cx="215" cy="47" r="2.6" fill="#fff"/><circle cx="208" cy="55" r="1.1" fill="#fff"/>' +
          '<rect class="palpebra" x="195" y="37" width="27" height="27" fill="#1f1f24"/></g>' +
          '<path d="M197 38 q10 -7 23 -1" stroke="#0a0a0b" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        "</g>" +
      "</g></svg>";
  }

  /* ---------- Sheldon correndo (de lado) ---------- */
  function sheldonCorre() {
    var i = ++n;
    return '<svg class="pet__svg" viewBox="0 0 290 180" aria-hidden="true">' + grad(i) +
      '<ellipse class="pet__sombra" cx="140" cy="172" rx="96" ry="7"/>' +
      '<g class="tras longe"><path d="M86 100 C78 118 80 142 84 160 q2 7 9 7 h9 q4 0 2 -5 q-6 -8 -2 -28 C100 114 98 100 86 100Z" fill="#4c4d54"/></g>' +
      '<g class="frente longe"><path d="M184 104 C182 122 182 142 184 160 q1 6 8 6 h9 q4 0 2 -5 q-6 -6 -4 -26 C200 116 196 104 184 104Z" fill="#4c4d54"/></g>' +
      '<g class="tronco">' +
        '<g class="rabo"><path d="M72 84 C48 80 30 62 30 38 C30 26 40 22 44 30 C44 52 56 68 78 72Z" fill="url(#rg' + i + ')"/><path d="M30 38 C30 26 40 22 44 30 C44 34 43 38 43 42 C38 40 33 40 30 38Z" fill="#5a5b62"/></g>' +
        '<path d="M68 88 C68 66 102 58 142 60 C180 62 204 72 210 90 C214 108 196 118 168 118 C130 120 94 118 78 110 C70 106 68 98 68 88Z" fill="url(#rg' + i + ')"/>' +
        '<path d="M88 66 C114 58 150 58 180 66" stroke="#c2c3ca" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<path d="M100 74 l6 -2 M118 70 l6 -2 M136 69 l6 -1 M154 70 l6 0 M110 86 l5 -1 M128 84 l5 -1" stroke="#6a6b72" stroke-width="1.8" opacity=".6" stroke-linecap="round"/>' +
        '<path d="M104 112 C132 118 162 118 184 112" stroke="#a7a8ae" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<g class="tras perto"><path d="M78 92 C66 110 68 136 74 158 q2 7 10 7 h10 q5 0 2 -5 q-7 -8 -2 -30 C98 110 96 92 78 92Z" fill="url(#rg' + i + ')"/></g>' +
        '<g class="frente perto"><path d="M178 102 C174 122 176 142 178 160 q1 6 8 6 h11 q5 0 2 -5 q-7 -6 -4 -28 C196 114 190 102 178 102Z" fill="url(#rg' + i + ')"/></g>' +
        '<path d="M172 64 C188 54 208 50 220 58 L224 90 C206 100 186 102 172 94Z" fill="url(#rg' + i + ')"/>' +
        '<path d="M190 98 C198 104 210 104 218 98" stroke="#a7a8ae" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<g class="cabeca">' +
          '<path class="orelha longe" d="M238 26 L252 -2 Q256 -6 258 0 L260 34Z" fill="#5c5d64"/>' +
          '<path d="M198 56 C194 34 212 20 232 22 C254 24 268 40 266 60 C264 78 248 90 230 90 C212 90 200 76 198 56Z" fill="url(#rc' + i + ')"/>' +
          '<g class="orelha perto"><path d="M206 36 L208 2 Q209 -4 214 0 L234 26Z" fill="url(#rg' + i + ')"/><path d="M210 30 L211 8 L226 26Z" fill="url(#pk' + i + ')"/></g>' +
          '<path d="M204 70 l-6 4 M206 76 l-6 2" stroke="#8a8b92" stroke-width="2" stroke-linecap="round"/>' +
          '<ellipse cx="254" cy="70" rx="14" ry="11" fill="#9d9ea5"/>' +
          '<path d="M264 62 l7 -1 l-3 6z" fill="#c98a92"/>' +
          '<path d="M266 72 q-3 6 -9 5" stroke="#3b3a3f" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          '<g class="olho"><path d="M226 50 q12 -13 26 0 q-13 11 -26 0z" fill="url(#ol' + i + ')"/><ellipse cx="240" cy="50" rx="2.8" ry="7.5" fill="#111"/><circle cx="244" cy="46" r="2" fill="#fff"/>' +
          '<rect class="palpebra" x="224" y="38" width="30" height="22" fill="#7d7e86"/></g>' +
          '<path d="M226 42 q12 -7 26 0" stroke="#55565d" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          '<g stroke="#e4e4e7" stroke-width="1.3" stroke-linecap="round" opacity=".9" class="bigode"><path d="M258 72 l30 -8"/><path d="M258 75 l30 1"/><path d="M256 78 l26 9"/></g>' +
        "</g>" +
      "</g></svg>";
  }

  /* ---------- Rito sentado (de frente, olhos seguem o mouse) ---------- */
  function ritoSentado() {
    var i = ++n;
    return '<svg class="pet__svg" viewBox="0 -12 220 262" aria-hidden="true">' + grad(i) +
      '<ellipse class="pet__sombra" cx="110" cy="240" rx="70" ry="8"/>' +
      '<g class="peito">' +
        '<path d="M48 238 C36 192 54 140 110 136 C166 140 184 192 172 238Z" fill="url(#rb' + i + ')"/>' +
        '<path d="M38 238 C30 212 40 190 56 186 C58 208 60 226 66 238Z" fill="#141416"/><path d="M182 238 C190 212 180 190 164 186 C162 208 160 226 154 238Z" fill="#141416"/>' +
        '<path d="M84 150 C96 170 124 170 136 150 C148 182 140 216 110 228 C80 216 72 182 84 150Z" fill="url(#wf' + i + ')"/>' +
        '<path d="M100 186 l4 4 M116 196 l4 3 M98 206 l4 2" stroke="#bdb5a8" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M70 178 C66 204 68 224 70 238 h26 C96 220 96 200 94 180Z" fill="url(#rb' + i + ')"/><path d="M150 178 C154 204 152 224 150 238 h-26 C124 220 124 200 126 180Z" fill="url(#rb' + i + ')"/>' +
        '<path d="M68 230 q14 -6 28 0 v8 h-28z" fill="url(#wf' + i + ')"/><path d="M124 230 q14 -6 28 0 v8 h-28z" fill="url(#wf' + i + ')"/>' +
        '<path d="M77 232 v6 M86 232 v6 M133 232 v6 M142 232 v6" stroke="#bdb5a8" stroke-width="1.4"/>' +
        '<path d="M62 146 C88 162 132 162 158 146" stroke="#ef5b0c" stroke-width="11" fill="none" stroke-linecap="round"/>' +
        '<g class="medalha"><circle cx="110" cy="166" r="8" fill="#f2c230" stroke="#b98d12" stroke-width="2"/><text x="110" y="170" font-size="10" font-weight="900" text-anchor="middle" fill="#8a650a" font-family="Archivo,sans-serif">R</text></g>' +
      "</g>" +
      '<g class="cabeca">' +
        '<g class="orelha esq"><path d="M60 60 C40 32 38 0 52 -6 C68 -8 86 30 88 48Z" fill="url(#rb' + i + ')"/><path d="M62 52 C48 32 48 8 54 2 C66 6 78 30 80 44Z" fill="url(#pk' + i + ')"/></g>' +
        '<g class="orelha dir"><path d="M160 60 C180 32 182 0 168 -6 C152 -8 134 30 132 48Z" fill="url(#rb' + i + ')"/><path d="M158 52 C172 32 172 8 166 2 C154 6 142 30 140 44Z" fill="url(#pk' + i + ')"/></g>' +
        '<path d="M42 88 C38 46 72 28 110 28 C148 28 182 46 178 88 C174 122 148 142 110 142 C72 142 46 122 42 88Z" fill="url(#rh' + i + ')"/>' +
        '<path d="M102 30 h16 C120 50 118 70 126 88 C116 96 104 96 94 88 C102 70 100 50 102 30Z" fill="url(#wf' + i + ')"/>' +
        '<path d="M72 50 q10 -4 20 0 M128 50 q10 -4 20 0" stroke="#0a0a0b" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M76 100 C76 84 144 84 144 100 C144 124 128 134 110 134 C92 134 76 124 76 100Z" fill="#27272c"/>' +
        '<path d="M84 98 q10 -6 18 0 M118 98 q8 -6 18 0" stroke="#000" stroke-width="2" fill="none" opacity=".5"/>' +
        '<path d="M96 92 C96 84 124 84 124 92 C124 102 116 106 110 106 C104 106 96 102 96 92Z" fill="#0a0a0b"/><ellipse cx="104" cy="90" rx="4" ry="2" fill="#fff" opacity=".5"/>' +
        '<path d="M110 106 v8 M94 116 q16 10 32 0" stroke="#0a0a0b" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<g class="lingua"><path d="M102 118 C100 136 120 136 118 118Z" fill="#ec6f86"/><path d="M110 120 v10" stroke="#c94d66" stroke-width="1.5"/></g>' +
        '<g class="olho esq"><circle cx="76" cy="72" r="14" fill="#f3efe6"/><g class="iris"><circle cx="76" cy="73" r="10" fill="#3a2618"/><circle cx="76" cy="73" r="5.5" fill="#050505"/><circle cx="80" cy="68" r="3" fill="#fff"/></g><rect class="palpebra" x="60" y="56" width="32" height="32" fill="#1f1f24"/></g>' +
        '<g class="olho dir"><circle cx="144" cy="72" r="14" fill="#f3efe6"/><g class="iris"><circle cx="144" cy="73" r="10" fill="#3a2618"/><circle cx="144" cy="73" r="5.5" fill="#050505"/><circle cx="148" cy="68" r="3" fill="#fff"/></g><rect class="palpebra" x="128" y="56" width="32" height="32" fill="#1f1f24"/></g>' +
      "</g></svg>";
  }

  /* ---------- Sheldon dormindo (enrolado) ---------- */
  function sheldonDorme() {
    var i = ++n;
    return '<svg class="pet__svg" viewBox="0 -40 260 190" aria-hidden="true">' + grad(i) +
      '<ellipse class="pet__sombra" cx="130" cy="142" rx="104" ry="7"/>' +
      '<g class="respira">' +
        '<path d="M30 110 C24 70 70 44 130 46 C196 48 236 74 232 108 C228 132 190 140 130 140 C70 140 34 134 30 110Z" fill="url(#rg' + i + ')"/>' +
        '<path d="M70 56 C110 44 170 46 206 66" stroke="#c2c3ca" stroke-width="3" fill="none" opacity=".4" stroke-linecap="round"/>' +
        '<path d="M120 60 l6 -2 M140 60 l6 0 M160 64 l6 1 M180 70 l5 2 M150 80 l5 0" stroke="#6a6b72" stroke-width="1.8" opacity=".6" stroke-linecap="round"/>' +
      "</g>" +
      '<g class="rabo"><path d="M60 128 C90 142 170 144 210 126 C222 120 232 124 224 132 C188 152 96 152 56 136Z" fill="#65666d"/></g>' +
      '<ellipse cx="62" cy="128" rx="14" ry="8" fill="#8d8e95"/><ellipse cx="94" cy="130" rx="14" ry="8" fill="#8d8e95"/>' +
      '<g class="cabeca">' +
        '<path class="orelha" d="M48 76 L42 46 Q44 41 49 45 L70 66Z" fill="#6c6d74"/><path d="M50 70 L47 52 L62 65Z" fill="url(#pk' + i + ')"/>' +
        '<path class="orelha o2" d="M90 66 L108 42 Q112 40 112 46 L106 78Z" fill="#6c6d74"/><path d="M94 66 L107 50 L104 72Z" fill="url(#pk' + i + ')"/>' +
        '<path d="M40 98 C36 74 56 62 80 64 C104 66 116 82 112 100 C108 118 92 126 74 124 C54 122 42 114 40 98Z" fill="url(#rc' + i + ')"/>' +
        '<ellipse cx="78" cy="108" rx="14" ry="9" fill="#9d9ea5"/>' +
        '<g class="dormindo"><path d="M54 94 q8 6 16 0" stroke="#2b2b30" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M86 94 q8 6 16 0" stroke="#2b2b30" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
        '<g class="acordado"><path d="M52 94 q9 -10 18 0 q-9 8 -18 0z" fill="url(#ol' + i + ')"/><ellipse cx="61" cy="94" rx="2" ry="5.5" fill="#111"/><path d="M86 94 q9 -10 18 0 q-9 8 -18 0z" fill="url(#ol' + i + ')"/><ellipse cx="95" cy="94" rx="2" ry="5.5" fill="#111"/></g>' +
        '<path d="M75 104 l6 0 l-3 4z" fill="#c98a92"/>' +
        '<g stroke="#e4e4e7" stroke-width="1.2" stroke-linecap="round" opacity=".85"><path d="M68 108 l-26 -2"/><path d="M68 111 l-24 6"/><path d="M88 108 l26 -2"/><path d="M88 111 l24 6"/></g>' +
      "</g>" +
      '<g class="zzz" font-family="Archivo,sans-serif" font-weight="900" fill="#ef5b0c"><text x="118" y="40" font-size="18">z</text><text x="132" y="22" font-size="24">z</text><text x="150" y="0" font-size="30">Z</text></g>' +
      "</svg>";
  }

  window.RITO_PETS = { rito: ritoCorre, sheldon: sheldonCorre };

  /* ---------- elementos ---------- */
  function balao(el, txt) {
    var b = document.createElement("span");
    b.className = "pet__fala"; b.textContent = txt;
    el.appendChild(b);
    setTimeout(function () { b.remove(); }, 1200);
  }
  function corredor(nome, extra) {
    var el = document.createElement("div");
    el.className = "pet pet--" + nome + (extra ? " " + extra : "");
    el.innerHTML = nome === "rito" ? ritoCorre() : sheldonCorre();
    el.setAttribute("role", "button"); el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", nome === "rito" ? "Rito, o buldogue" : "Sheldon, o gato");
    function fala() { balao(el, nome === "rito" ? "Au! Au!" : "Miau!"); el.classList.remove("pulo"); void el.offsetWidth; el.classList.add("pulo"); }
    el.addEventListener("click", fala);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fala(); } });
    return el;
  }

  function montar(dupla, volta, extra) {
    // ida: o Rito persegue o Sheldon (para a direita) · volta: o Sheldon persegue o Rito
    var dentro = document.createElement("div");
    dentro.className = "dupla__in" + (volta ? " virado" : "");
    var a = volta ? corredor("sheldon", extra) : corredor("rito", extra);
    var b = volta ? corredor("rito", extra) : corredor("sheldon", extra);
    a.classList.add("cacador"); b.classList.add("fujao");
    dentro.appendChild(a); dentro.appendChild(b);
    dupla.innerHTML = ""; dupla.appendChild(dentro);
  }

  /* 1) topo: perseguição sem fim, com pulos e latidos no meio */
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
      volta = !volta; montar(dupla, volta);
    });
    setInterval(function () {
      if (document.hidden) return;
      var f = dupla.querySelector(".fujao"), c = dupla.querySelector(".cacador");
      if (!f || !c) return;
      var r = Math.random();
      if (r < 0.4) { f.classList.remove("salto"); void f.offsetWidth; f.classList.add("salto"); }
      else if (r < 0.75) balao(c, c.classList.contains("pet--rito") ? "Au!" : "Fsss!");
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

  /* 3) Rito sentado de olho no cursor */
  function vigia(alvo) {
    if (!alvo) return;
    var el = document.createElement("div");
    el.className = "pet pet--sentado";
    el.innerHTML = ritoSentado();
    el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", "Rito, de olho no seu pedido");
    alvo.appendChild(el);
    var irises = el.querySelectorAll(".iris");
    if (!RM) addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.3;
      var dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300) * 4;
      irises.forEach(function (ir) { ir.style.transform = "translate(" + (dx / d * k) + "px," + (dy / d * k) + "px)"; });
      el.classList.toggle("perto", d < 160);
    });
    function carinho() { balao(el, ["Au!", "Cadê o pedido?", "Hehe", "Au au!"][Math.random() * 4 | 0]); el.classList.remove("feliz"); void el.offsetWidth; el.classList.add("feliz"); }
    el.addEventListener("click", carinho);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); carinho(); } });
  }

  /* 4) Sheldon dormindo em cima do RITO */
  function soneca(alvo) {
    if (!alvo) return;
    var el = document.createElement("div");
    el.className = "pet pet--dorme";
    el.innerHTML = sheldonDorme();
    el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", "Sheldon dormindo");
    alvo.appendChild(el);
    var t;
    function acorda() {
      el.classList.add("acorda"); balao(el, "Mrrr... me deixa dormir");
      clearTimeout(t); t = setTimeout(function () { el.classList.remove("acorda"); }, 2600);
    }
    el.addEventListener("click", acorda);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); acorda(); } });
  }

  window.RITO_PETS.iniciar = function () {
    pista(document.getElementById("pistaTopo"));
    passagens();
    vigia(document.getElementById("ritoVigia"));
    soneca(document.getElementById("petsRodape"));
  };
})();
