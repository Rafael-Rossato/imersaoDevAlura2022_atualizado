function Converter() {
    // Para referenciar da onde a funcao ira tirar o valor
    var valorElemento = document.getElementById("valor");

    // Para pegar apenas o valor que vai ser digitado no input, não o valor que está no HTML inteiro desse ID
    var valor = valorElemento.value;
    
    // Transforma o valor digitado em decimal
    var valorEmDolarNumerico = parseFloat(valor)

    // Conversão em Si, o * 5 Seria o valor do Dolar no dia da conversão
    var valorEmReal = valorEmDolarNumerico * 5 

    // Retorno no CONSOLE (NÃO NA PROPRIA PAGINA) para o Usuário da funcao, nesse caso, conversao de um valor em Reais para Dolar
    console.log(valorEmReal);

    //  Retorno NA PROPRIA PAGINA para o Usuário.
    var elementoValorConvertido = document.getElementById("valorConvertido")
    var valorConvertido = "O Resultado em real é R$ " + valorEmReal
    
    elementoValorConvertido.innerHTML  = valorConvertido
}