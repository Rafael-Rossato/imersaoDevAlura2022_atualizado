

function listarFilmes() {
    let divFilmes = document.querySelector(".filmes")
     var listaFilmes =
        ["https://musicart.xboxlive.com/7/e63b1100-0000-0000-0000-000000000002/504/image.jpg?w=1920&h=1080",
        "https://m.media-amazon.com/images/M/MV5BNDE4NDk1ODItMWVkNi00YTA0LWIzNDEtYzdjYjA2MGE3MzllXkEyXkFqcGc@._V1_.jpg",
        "https://m.media-amazon.com/images/I/A1JVqNMI7UL._AC_SL1500_.jpg"]

    let gerarListaDeFilmes = ""

    for (var i = 0; i < listaFilmes.length; i++) {
        gerarListaDeFilmes = gerarListaDeFilmes + `<img src = ${listaFilmes[i]} class = "imagens">`
        // .write("<img src =" + listaFilmes[i] + ">")
    }
    divFilmes.innerHTML = gerarListaDeFilmes
    
    setTimeout(() => {
        let imagens = document.querySelectorAll(".filmes > .imagens")
        imagens.forEach(image => {
            image.classList.add("imagensteste")
        });
    }, 100);

}


