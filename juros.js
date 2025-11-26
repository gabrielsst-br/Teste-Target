const readline = require("readline");

// Configurar entrada do terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função de cálculo
function calcularJuros(valor, dataVencimentoStr) {
  const hoje = new Date();
  const dataVencimento = new Date(dataVencimentoStr);

  const diffTime = hoje - dataVencimento;
  const diasAtraso = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const formatar = (numero) => 
    numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  if (diasAtraso <= 0) {
    console.log(`
📅 Dias de atraso: 0
💰 Juros: R$ 0,00
💵 Valor final: ${formatar(valor)}
    `);
    return;
  }

  const juros = valor * 0.025 * diasAtraso;
  const valorFinal = valor + juros;

  console.log(`
📅 Dias de atraso: ${diasAtraso}
💰 Juros: ${formatar(juros)}
💵 Valor final: ${formatar(valorFinal)}
  `);
}

// Perguntas no terminal
rl.question("Digite o valor original (ex: 1000): ", (valorInput) => {
  const valor = Number(valorInput);

  rl.question("Digite a data de vencimento (formato YYYY-MM-DD): ", (dataVencimento) => {
    calcularJuros(valor, dataVencimento);
    rl.close();
  });
});