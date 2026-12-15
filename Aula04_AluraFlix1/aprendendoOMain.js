var listaFilmes = ["Yesterday", "A chegada", "Escola de Rock"]

// Adiciona um elemento ao array, veja que na linha 1 não defini ele no array, mas o resultado na tela sai certinho ele no final
listaFilmes.push("Harry Potter 1")
listaFilmes.push("Harry Potter 2")
listaFilmes.push("Harry Potter 3")
listaFilmes.push("Harry Potter 4")
listaFilmes.push("Harry Potter 5")
listaFilmes.push("Harry Potter 6")
listaFilmes.push("Harry Potter 7")

// Insustentável fazer dessa maneira, usaremos o for para resolver o caso
// document.write("<p>" + listaFilmes[0] + "</p>")
// document.write("<p>" + listaFilmes[1] + "</p>")
// document.write("<p>" + listaFilmes[2] + "</p>")
// document.write("<p>" + listaFilmes[3] + "</p>")

for (var indice = 0; indice < listaFilmes.length; indice++) {
    document.write("<p>" + listaFilmes[indice] + "</p>") 
}