//Criar um programa que receba o nome e o preço de 5 produtos, armazene os nomes em um array. Depois, calcular o total da compra, verificar se o cliente terá desconto e mostrar o resultado. 
//regras: 
// Se o total for maior ou iguala R$ 200,00, aplicar 10% de desconto.
// Caso contrario, nao aplicar desconto.  
let nomesProdutos = [];
let precosProdutos = [];

function cadastrarProduto() {

    let nome = document.getElementById("nomeProduto").value;
    let preco = parseFloat(document.getElementById("precoProduto").value);

    if(nome != "" && !isNaN(preco) && preco > 0){

        nomesProdutos.push(nome);
        precosProdutos.push(preco);

        document.getElementById("nomeProduto").value = "";
        document.getElementById("precoProduto").value = "";

        if(nomesProdutos.length == 5){
            calcularCompra();
        }
        else{
            document.getElementById("resultado").innerHTML =
            `<p>Produtos cadastrados: ${nomesProdutos.length}/5</p>`;
        }

    }else{
        alert("Digite um nome e um preço válido!");
    }
}

function calcularCompra(){

    let total = 0;

    for(let i = 0; i < precosProdutos.length; i++){
        total += precosProdutos[i];
    }

    let desconto = 0;
    let totalFinal = total;

    if(total >= 200){
        desconto = total * 0.10;
        totalFinal = total - desconto;
    }

    document.getElementById("resultado").innerHTML =`
    <h3>Resumo da Compra</h3>
    <p><strong>Produtos:</strong> ${nomesProdutos.join(", ")}</p>
    <p><strong>Total:</strong> R$ ${total.toFixed(2)}</p>
    <p><strong>Desconto:</strong> R$ ${desconto.toFixed(2)}</p>
    <p><strong>Total a pagar:</strong> R$ ${totalFinal.toFixed(2)}</p>
    `;
}
