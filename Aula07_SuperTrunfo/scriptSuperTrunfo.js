var carta1 = {
    nome: "Bulbasauro",
    imagem: "https://1.bp.blogspot.com/-rACSJRla57A/XuXAktqFmwI/AAAAAAAAEiA/p-I6qE3iUfYgpJg_CBLo_hk8j0M90b-TwCK4BGAsYHg/s300/bulbasaur-icon.png",
    atributos: {
        ataque: 9,
        defesa: 5,
        magia: 3,
    }
}

var carta2 = {
    nome: "Charizard",
    imagem: "https://img.joomcdn.net/5b0b3d8c71b6a293e51463dbc3f901e340f810e6_original.jpeg",
    atributos: {
        ataque: 10,
        defesa: 1,
        magia: 10,
    }
}

var carta3 = {
    nome: "Machamp",
    imagem: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/068.png",
    atributos: {
        ataque: 10,
        defesa: 2,
        magia: 0,
    }
}

var carta4 = {
    nome: "Nasa",
    imagem: "https://m.media-amazon.com/images/I/6111kA98OPL.png",
    atributos: {
        ataque: 9,
        defesa: 8,
        magia: 5,
    }
}

var carta5 = {
    nome: "Vader",
    imagem: "https://sm.ign.com/ign_br/screenshot/default/darth-vader_5yvm.jpg",
    atributos: {
        ataque: 10,
        defesa: 9,
        magia: 0,
    }
}

var carta6 = {
    nome: "Obi wan",
    imagem: "https://super.abril.com.br/wp-content/uploads/2022/06/AMP_obiwan8.png",
    atributos: {
        ataque: 9,
        defesa: 10,
        magia: 1,
    }
}

var cartas = [carta1, carta2, carta3, carta4, carta5, carta6]
var cartaMaquina
var cartaJogador

function sortearCarta() {
    var numeroCartaMaquina = parseInt(Math.random() * 6)
    cartaMaquina = cartas[numeroCartaMaquina]

    // -- Comentado para não saber qual a carta do inimigo, por motivos obvios, porem n tirei do codigo por motivo de testes
    console.log(cartaMaquina) 

    var numeroCartaJogador = parseInt(Math.random() * 6)
    while (numeroCartaMaquina == numeroCartaJogador) {
        numeroCartaJogador = parseInt(Math.random() * 6)
    }
    cartaJogador = cartas[numeroCartaJogador]
    console.log(cartaJogador)

    document.getElementById("btnSortear").disabled = true
    document.getElementById("btnJogar").disabled = false

    exibirOpcoes()
    exibirCartaJogador()
}

function exibirOpcoes() {
    var opcoes = document.getElementById("opcoes")
    var opcoesTexto = ""

    for (var atributo in cartaJogador.atributos) {
        opcoesTexto += "<input type='radio' name= 'atributo' value= '" + atributo + "'>" + atributo;
    }
    opcoes.innerHTML = opcoesTexto
}

function obtemAtributoSelecionado() {
    var radioAtributos = document.getElementsByName("atributo")

    for (var i = 0; i < radioAtributos.length; i++) {
        if (radioAtributos[i].checked == true) {
            return radioAtributos[i].value
        }
    }
}

function jogar() {
    var atributoSelecionado = obtemAtributoSelecionado()
    var elementoResultado = document.getElementById("resultado")
    var valorCartaJogador = cartaJogador.atributos[atributoSelecionado]
    var valorCartaMaquina = cartaMaquina.atributos[atributoSelecionado]

    if(valorCartaJogador > valorCartaMaquina) {
        elementoResultado.innerHTML = "Você Venceu! Você: " + valorCartaJogador + " // Eles: " + valorCartaMaquina
    } else if(valorCartaJogador < valorCartaMaquina) {
        elementoResultado.innerHTML = "Você Perdeu! Você: " + valorCartaJogador + " // Eles: " + valorCartaMaquina
    }  else {
        elementoResultado.innerHTML = "Temos um empate! Valor: " + valorCartaJogador
    }

}   

function exibirCartaJogador() {
    var divCartaJogador = document.getElementById("carta-jogador")
    
    //  divCartaJogador.style.backgroundImage=  "url (" + cartaJogador.imagem} + ")" Na linha abaixo está o jeito mais moderno de descrever essa linha
     divCartaJogador.style.backgroundImage=  `url(${cartaJogador.imagem})`
     var moldura =
     '<img src="https://www.alura.com.br/assets/img/imersoes/dev-2021/card-super-trunfo-transparent.png" style=" width: inherit; height: inherit; position: absolute;">';
   var tagHTML = "<div id='opcoes' class='carta-status'>";
}



// AULA  8 25:30
/* Anotações de aula : ao invés de usar o while, poderiamos ter usado um meio de "retirar" a carta que a maquina havia selecionado, como é na vida real
 Antes do jogador pegar sua carta. (Remover a carta do array)*/

//  REFLEXÕES : 
//  E se eu não selecionasse nenhum Radio? console : cartaJogador is not defined. resultado : undefined
// Tratamento de exceção : Deixar algum radio por padrão / mensagem de erro para o usuário selecionar algum atributo (elemento radio)