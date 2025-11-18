
let operacao = null;

function setOperacao(op) {
  operacao = op;
  document.querySelectorAll('.op').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

function getValores() {
  return {
    n1: parseFloat(document.getElementById('n1').value),
    n2: parseFloat(document.getElementById('n2').value),
    res: document.getElementById('resultado')
  };
}

function calcular() {
  const { n1, n2, res } = getValores();

  if (isNaN(n1) || isNaN(n2)) return res.textContent = "Preencha os dois números!";
  if (!operacao) return res.textContent = "Selecione uma operação!";

  let resultado;
  switch (operacao) {
    case '+': resultado = n1 + n2; break;
    case '-': resultado = n1 - n2; break;
    case '*': resultado = n1 * n2; break;
    case '/': resultado = n2 === 0 ? "Erro: divisão por zero" : n1 / n2; break;
  }

  res.textContent = `Resultado: ${resultado}`;
}

// ---------------- VERIFICAÇÕES ---------------- //

function verificarMaior() {
  const { n1, n2, res } = getValores();
  res.textContent = n1 > n2 ? "Sim! O primeiro é maior." : "Não, o primeiro NÃO é maior.";
}

function verificarPares() {
  const { n1, n2, res } = getValores();
  res.textContent = (n1 % 2 === 0 && n2 % 2 === 0) ? "Sim! Ambos são pares." : "Não, pelo menos um não é par.";
}

function verificarMultiplo() {
  const { n1, n2, res } = getValores();
  if (n2 === 0) return res.textContent = "Não existe múltiplo de zero!";
  res.textContent = (n1 % n2 === 0) ? "Sim! O primeiro é múltiplo do segundo." : "Não, não é múltiplo.";
}

function verificarIguais() {
  const { n1, n2, res } = getValores();
  res.textContent = n1 === n2 ? "Sim! Eles são iguais." : "Não, eles são diferentes.";
}

function verificarSomaPar() {
  const { n1, n2, res } = getValores();
  const soma = n1 + n2;
  res.textContent = soma % 2 === 0 ? "A soma é PAR." : "A soma é ÍMPAR.";
}

function verificarSoma10() {
  const { n1, n2, res } = getValores();
  res.textContent = (n1 + n2) > 10 ? "Sim! A soma é maior que 10." : "Não, a soma não passa de 10.";
}

function verificarImparPar() {
  const { n1, n2, res } = getValores();
  res.textContent = (n1 % 2 !== 0 && n2 % 2 === 0) 
    ? "Sim! O primeiro é ímpar e o segundo é par." 
    : "Não, a condição não foi atendida.";
}

function verificarNegativo() {
  const { n1, res } = getValores();
  res.textContent = n1 < 0 ? "Sim! O primeiro número é negativo." : "Não, o primeiro número NÃO é negativo.";
}

function resetar() {
  document.getElementById('n1').value = "";
  document.getElementById('n2').value = "";
  document.getElementById('resultado').textContent = "";
  operacao = null;

  document.querySelectorAll('.op').forEach(btn => btn.classList.remove('active'));
}
