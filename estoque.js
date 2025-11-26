// -------------------------
// JSON do estoque
// -------------------------
const data = {
  estoque: [
    { "codigoProduto": 101, "descricaoProduto": "Caneta Azul", "estoque": 150 },
    { "codigoProduto": 102, "descricaoProduto": "Caderno Universitário", "estoque": 75 },
    { "codigoProduto": 103, "descricaoProduto": "Borracha Branca", "estoque": 200 },
    { "codigoProduto": 104, "descricaoProduto": "Lápis Preto HB", "estoque": 320 },
    { "codigoProduto": 105, "descricaoProduto": "Marcador de Texto Amarelo", "estoque": 90 }
  ]
};


// -------------------------
// Função para atualizar ou criar produto
// -------------------------
function atualizarOuCriarProduto(descricaoProduto, quantidadeMovimentada) {
  // Verifica se o produto já existe
  let produto = data.estoque.find(p => p.descricaoProduto === descricaoProduto);

  if (produto) {
    // Aplica movimentação: pode ser positiva (entrada) ou negativa (saída)
    produto.estoque += quantidadeMovimentada;

    // Estoque final não pode ser negativo
    if (produto.estoque < 0) {
      produto.estoque = 0;
    }

    console.log(`Estoque atualizado: ${produto.descricaoProduto} = ${produto.estoque}`);
    return produto;
  }

  // Produto NÃO existe → criar novo com código sequencial
  const ultimoCodigo = data.estoque[data.estoque.length - 1].codigoProduto;

  // Estoque inicial não pode começar negativo
  let estoqueInicial = quantidadeMovimentada < 0 ? 0 : quantidadeMovimentada;

  const novoProduto = {
    "codigoProduto": ultimoCodigo + 1,
    "descricaoProduto": descricaoProduto,
    "estoque": estoqueInicial
  };

data.estoque.push(novoProduto);

  console.log("Novo produto criado:", novoProduto);
  return novoProduto;
}


// -------------------------
// Exemplos de uso
// -------------------------

// Saída grande → nunca fica negativo
atualizarOuCriarProduto("Caneta Azul", -200);

// Produto novo → mesmo que negativo, começa com 0
atualizarOuCriarProduto("Apontador Rosa", -10);

// Entrada normal
atualizarOuCriarProduto("Caderno Universitário", 50);

atualizarOuCriarProduto("Borracha Preta", 30);

console.log("\nEstado atual do estoque:", data.estoque);
