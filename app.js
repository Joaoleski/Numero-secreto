alert("Seja bem vindo!");
let dificuldade = parseInt(prompt("Digite um numero maximo que o desafio pode sortear"));
let numeroSecreto = parseInt(Math.random() * dificuldade + 1);
let chute;
let tentativas = 1;
// enquanto chute não for igual ao numero secreto
while (chute != numeroSecreto) {
    chute = prompt(`Escolha um número entre 1 e ${dificuldade}`);
    // se chute for igual ao numero secreto
    if (chute == numeroSecreto ) {
        //para
        break;
    } else {
        if (chute > numeroSecreto) {
        alert(`O número secreto é menor que ${chute}`);
        } else {
        alert(`O número secreto é maior que ${chute}`);
        }
        tentativas++;
    }
}

let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";   
    alert(`Você é foda cachorro! o numero certeiro foi o ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);
