let Oxigenio = Number(prompt("Insira a quantidade de oxigenio restante (em litros):"));
let Pessoas = Number(prompt("Insira a quantidade de pessoas em marte"));
const consumoDiario = 15; //litros por pessoa.

// consumo total é baseado na quantidade de pessoas multiplicado pelo consumo diário por pessoa.
let consumoTotaBase = Pessoas * consumoDiario;
let diasRestantes = Oxigenio / consumoTotaBase;

alert(`Relatório de Marte: Restam ${diasRestantes.toFixed(0)} dias de oxigênio!`);

alert("oii");