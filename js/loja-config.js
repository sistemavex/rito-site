/* =========================================================
   RITO — CONFIGURAÇÃO DA LOJA
   Este é o arquivo que você edita no dia a dia:
   preços, tamanhos, peças novas, esgotadas etc.
   ========================================================= */
window.RITO_LOJA = {
  // WhatsApp que recebe os pedidos (só números, com 55 + DDD)
  whatsapp: "5562982339805",

  // Tamanhos oferecidos, na ordem em que aparecem
  tamanhos: ["P", "M", "G", "GG", "XG"],

  // Formas de pagamento mostradas na sacola
  pagamentos: ["Pix", "Cartão (link de pagamento)", "Combinar pelo WhatsApp"],

  // Formas de entrega mostradas na sacola
  entregas: ["Retirar com a Rito", "Entrega / envio (frete a combinar)"],

  /* ---------------------------------------------------------
     PRODUTOS
     preco: número em reais (ex.: 89.9). Deixe null para mostrar "Preço sob consulta".
     status: "disponivel" | "em-breve" | "esgotado"
     imagens: [frente, costas]
     capa: 1 mostra as costas primeiro no card (use quando a estampa principal está nas costas)
     --------------------------------------------------------- */
  produtos: [
    {
      id: "zero-dias", capa: 1, nome: "0 Dias Sem Ofensas", cor: "Preta", tom: "preta",
      preco: null, status: "disponivel",
      descricao: "Frente com o Rito no peito e etiqueta laranja na manga. Costas com a frase “Já estamos há 0 dias sem ofensas”.",
      imagens: ["img/loja/zero-dias-frente.webp", "img/loja/zero-dias-costas.webp"]
    },
    {
      id: "la-ele", capa: 1, nome: "Lá Ele!", cor: "Laranja", tom: "laranja",
      preco: null, status: "disponivel",
      descricao: "Frente com o Rito no peito. Costas com “Lá ele!” e o Rito de óculos escuros.",
      imagens: ["img/loja/la-ele-frente.webp", "img/loja/la-ele-costas.webp"]
    },
    {
      id: "pense", capa: 1, nome: "Antes de Publicar, Pense", cor: "Preta", tom: "preta",
      preco: null, status: "disponivel",
      descricao: "Frente com o Rito no peito. Costas com a frase “Antes de publicar alguma coisa, pense” e o Rito pensador.",
      imagens: ["img/loja/pense-frente.webp", "img/loja/pense-costas.webp"]
    },
    {
      id: "rapadura", capa: 1, nome: "Rapadura Is Sweet", cor: "Branca", tom: "branca",
      preco: null, status: "disponivel",
      descricao: "Frente com o Rito no peito. Costas com “Rapadura is sweet but is not soft”, no estilo de cartaz britânico.",
      imagens: ["img/loja/rapadura-frente.webp", "img/loja/rapadura-costas.webp"]
    },
    {
      id: "braddock", capa: 1, nome: "Não Responda o Braddock", cor: "Branca", tom: "branca",
      preco: null, status: "disponivel",
      descricao: "Frente com o Rito no peito. Costas com a frase do Braddock e a foto dos dois buldogues.",
      imagens: ["img/loja/braddock-frente.webp", "img/loja/braddock-costas.webp"]
    },
    {
      id: "logo-rito", nome: "Logo Rito", cor: "Branca", tom: "branca",
      preco: null, status: "disponivel",
      descricao: "Frente com o logo grande da Rito. Costas com a assinatura RITO na nuca.",
      imagens: ["img/loja/logo-rito-frente.webp", "img/loja/logo-rito-costas.webp"]
    },
    {
      id: "basica-laranja", nome: "Básica Rito", cor: "Laranja", tom: "laranja",
      preco: null, status: "disponivel",
      descricao: "A básica da casa: o Rito pequeno no peito e a assinatura RITO na nuca.",
      imagens: ["img/loja/basica-laranja-frente.webp", "img/loja/basica-laranja-costas.webp"]
    }
  ]
};
