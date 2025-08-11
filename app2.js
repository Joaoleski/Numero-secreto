/*let diaDaSemana = prompt ("Qual o dia da semana?")
if (diaDaSemana == "sabado" || diaDaSemana =="domingo") {
alert ("Bom final de semana")
} else {
    alert ("Boa semana bb")
}*/

/*let numero = prompt ("Digite um numero")
if (numero >= 0) {
    alert ("Seu numero é positivo!")
} else {
    alert ("Seu numero é negativo")
}*/

/*let pontuacao = prompt ("Pontuação total")
if (pontuacao >= 100) {
    alert ("Parabens você venceu!")
} else {
    alert ("Você perdeu seu broxa!")
}*/

/*let saldo = prompt ("Qual é seu saldo?")
alert (`seu saldo é: ${saldo}`)*/

/*let nome = prompt ("Qual é o seu nome?")
alert (`Boas vindas ${nome}`)*/

/*let contador = 1;
while (contador < 4) {
  alert('Executando a interação ' + contador);
  contador = contador + 1;
}*/

//Contador progressivo 1 a 10
/*let contador = 1
while (contador <= 10) {
    alert (`${contador}`)
    contador++
}*/

//Contador regressivo 10 a 0
/*let contador = 10
while (contador >= 0) {
    alert (`${contador}`)
    contador--
}*/

//Contagem regressiva numero escolhido até 0
/*let numero = prompt ("Contagem regressiva")
let contador = numero
while (contador >= 0) {
    alert (`${contador}`)
    contador--
}*/

//Contagem progressiva 0 até o numero escolhido
/*let numero = prompt ("Contagem progressiva")
let contador = 0
while (contador <= numero ) {
    alert (`${contador}`)
    contador++
}*/

console.log ("Boas vindas");
let nome = "João";
console.log (`Olá ${nome}`);
alert(`Olá ${nome}`);
let linguagemFavorita = prompt("Qual a linguagem de programação que você mais gosta?");
console.log (`linguagem favorita é: ${linguagemFavorita}`);
let valor1 = parseInt(prompt("Valor 1 de sua escolha?"));
let valor2 = parseInt(prompt("Valor 2 de sua escolha?"));
let resultado = valor1 + valor2;
console.log (`O resultado é: ${resultado}`);
let resultado3 = valor1 - valor2;
console.log (`O resultado é: ${resultado3}`);
let idade = prompt ("Qual a sua idade?");

if (idade >= 18) {
    console.log ("você é maior de idade");
} else {
    console.log ("você é menor de idade");
}

let numero = prompt ("Me de um número qualquer");
    
if (numero > 0) {
    alert("Seu numero é positivo");
} else if (numero < 0) {
    alert("Seu numero é negativo");
} else {
    alert("Seu numero é zero");
}

let contagem = 0
while (contagem < 11) {
    alert (`${contagem}`);
    contagem++
}

let nota = prompt ("Me de uma nota");
if (nota >= 7 ) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}

let numeroaleatorio = Math.random();
console.log(numeroaleatorio);
numeroaleatorio = (Math.random() * 10 + 1 );
console.log(numeroaleatorio);
numeroaleatorio = (Math.random() * 1000 + 1 );
console.log(numeroaleatorio);
numeroaleatorio = (Math.random() * 10000 + 1 );
console.log(numeroaleatorio);
