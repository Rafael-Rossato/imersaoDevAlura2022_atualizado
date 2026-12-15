// Criação do objeto "rafa", tendo seus atributos definidos, separados por vírgula.
var rafa = {
    nome: "Rafa",
    vitorias: "2",
    empates: "1",
    derrotas: "1",
    pontos: "0"
}

var paulo = {
    nome: "Paulo",
    vitorias: "1",
    empates: "1",
    derrotas: "2",
    pontos: "0"
}

var pedro = {
    nome: "Pedro",
    vitorias: "3",
    empates: "4",
    derrotas: "3",
    pontos: "0"
}

// Função para calcular os pontos de cada jogador
function calculaPontos(jogador) {
    var pontos = (jogador.vitorias * 3) + (jogador.empates * 1)
    return pontos;
}

// Calculando os pontos dos jogadores rafa e paulo por meio da invocação de seus atributos .pontos e a  funcao calculaPontos
rafa.pontos = calculaPontos(rafa)
paulo.pontos = calculaPontos(paulo)
pedro.pontos = calculaPontos(pedro)


var jogadores = [rafa,paulo,pedro]
// console.log(jogadores)

function exibeJogadoresNaTela(jogadores) {
    var elemento = ""
    for(var i = 0; i < jogadores.length; i++) {
        elemento += "<tr><td>" + jogadores[i].nome + "</td>"
        elemento += "<td>" + jogadores[i].vitorias + "</td>"
        elemento += "<td>" + jogadores[i].empates + "</td>"
        elemento += "<td>" + jogadores[i].derrotas + "</td>"
        elemento += "<td>" + jogadores[i].pontos + "</td>"
        elemento += "<td><button onClick='adicionarVitoria("+ i +")'>Vitória</button></td>"
        elemento += "<td><button onClick='adicionarEmpate("+ i +")'>Empate</button></td>"
        elemento += "<td><button onClick='adicionarDerrota("+ i +")'>Derrota</button></td>"
        elemento += "<td><button onClick='zerarTabela("+ i +")'>Zerar</button></td>"
        elemento += "</tr>"
    }

var tabelaJogadores = document.getElementById("tabelaJogadores")
tabelaJogadores.innerHTML = elemento

}

exibeJogadoresNaTela(jogadores)

function adicionarVitoria(i) {
    var jogador = jogadores[i]
    jogador.vitorias++
    jogador.pontos = calculaPontos(jogador)
    exibeJogadoresNaTela(jogadores)
}

function adicionarEmpate(i) {
    var jogador = jogadores[i]
    jogador.empates++
    jogador.pontos = calculaPontos(jogador)
    exibeJogadoresNaTela(jogadores)
}

function adicionarEmpate(i) {
    var jogador = jogadores[i]
    jogador.empates++
    jogador.pontos = calculaPontos(jogador)
    exibeJogadoresNaTela(jogadores)
}

function adicionarDerrota(i) {
    var jogador = jogadores[i]
    jogador.derrotas++
    exibeJogadoresNaTela(jogadores)
}

function zerarTabela(i) {
    var jogador = jogadores[i]
    jogador.vitorias = 0
    jogador.empates = 0
    jogador.derrotas = 0
    jogador.pontos = calculaPontos(jogador)
    exibeJogadoresNaTela(jogadores)
}

// === DESAFIOS ===
// Ao empatar, fazer com que contabilize o ponto para os dois jogadores que empataram
// Ao ter derrota, registrar uma vitória para o outro jogador
// Botão para zerar pontos -- FEITO