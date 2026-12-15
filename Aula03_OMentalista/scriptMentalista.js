// Programa destinado a sortear um número aleatório entre 1 a 10
// Aprendizados : Math.random, praticando elementos como parseInt, getElementById ...

function chutar() {

    var numeroSecreto = parseInt(Math.random() * 10)

    // 
    var elementoResultado = document.getElementById("resultado")

    // Criando uma variavel chute, pegando o elemento que possua o ID "valor", o .value retorna apenas seu valor, não tudo que consta no HTML
    // Parse int serve para transformar string em numero inteiro (INT)
    var chute = parseInt(document.getElementById("valor").value);

    //  usando o console.log pra ver no console ver se tem algo errado. Deu certo, significa que ta certo
    //  console.log(chute);
    //  console.log(numeroSecreto);

    if(chute == numeroSecreto) {
        elementoResultado.innerHTML = "Você acertou, Parabéns"
    } 
    else if(chute > 10 || chute < 0) {
        elementoResultado.innerHTML = "ENTRE 1 A 10 PARÇA, POR FAVOR"
    }
    else {
        elementoResultado.innerHTML ="Errowww, o número secreto era " + numeroSecreto;
    }
    
}

// Desafios : Dar 3 tentativas para o usuário e revelar na última tentativa qual era o número desejado
//            Falar que o número que você chutou é maior ou menor que o número secreto, de forma a dar uma dica para o usuário.
// Pesquisar : Diferença entre =, ==, ===
