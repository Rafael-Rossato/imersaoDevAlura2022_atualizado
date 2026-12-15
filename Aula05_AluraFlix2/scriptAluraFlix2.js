function adicionarFilme() {

    // Criando variável, que irá pegar o valor dentro do id "filme", neste caso, no HTML é um input
    var filmeFavorito = document.getElementById("filme").value

    if (filmeFavorito.endsWith(".jpg")) {
        listarFilmesNaTela(filmeFavorito)
    } else {
        console.error("Insira um endereço de imagem de filme válido")
    }

    document.getElementById("filme").value = ""
}

function listarFilmesNaTela(filme) {

    // Criando variável, aqui serão "impressos" na tela os Filmes favoritos, no caso as imagens deles
    var elementofilmeFavorito = "<img src = " + filme + ">"

    // Criando váriavel, irá listar os filmes dentro do elemento com o id listaFilmes, nesse caso uma div
    var elementoListaFilmes = document.getElementById("listaFilmes")

    // Coloca dentro da tag do HTML filmeFavorito  para poder aparecer na tela
    // O problema nesse caso é que ao ir adicionando filmes, ele sobrescreve o anterior, iremos corrigir de maneira com que pegue os filmes adicionados 
    // anteriormente e esse que está sendo adicionado agora  seja adicionado na sequencia
    // elementoListaFilmes.innerHTML = filmeFavorito

    // Complementa para aparecer na página o filme desejado sem que seja incluído o input colocado anteriormente, é colocado em cadeia.
    elementoListaFilmes.innerHTML = elementoListaFilmes.innerHTML + elementofilmeFavorito
}

//DESAFIOS
// Remover um filme
// Além da imagem, colocar o nome do filme logo abaixo

