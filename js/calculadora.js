const numero1 = document.getElementById('numero1');
const numero2 = document.getElementById('numero2');
const resultado = document.getElementById('resultd');

function somar() {
    console.log(numero1, numero2);
    resultado.textContent = Number(numero1) + Number(numero2);
}
function Subtrair() {
     console.log(numero1, numero2);
    resultado.textContent = Number(numero1) - Number(numero2);
}
function Multiplicar() {
     console.log(numero1, numero2);
    resultado.textContent = Number(numero1) * Number(numero2);
}
function Dvividir() {
     console.log(numero1, numero2);
    resultado.textContent = Number(numero1) / Number(numero2);
}

function limpar() {
    numero1.value = "";
    numero2.value = "";
    resultado.innerText = "";
}