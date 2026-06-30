let carrinho = [];

function adicionarCarrinho(nome, preco){

    carrinho.push({
        nome: nome,
        preco: Number(preco)
    });

    atualizarCarrinho();
}

function atualizarCarrinho(){

    const lista = document.getElementById("lista-carrinho");
    const total = document.getElementById("total");
    const quantidade = document.getElementById("quantidade-itens");

    lista.innerHTML = "";

    let valorTotal = 0;

    if(carrinho.length === 0){

        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
        total.innerHTML = "Total: R$ 0,00";
        quantidade.innerHTML = "Itens: 0";

        return;
    }

    carrinho.forEach((produto, indice)=>{

        valorTotal += produto.preco;

        lista.innerHTML += `
        <div class="item-carrinho">
            <strong>${produto.nome}</strong><br>
            R$ ${produto.preco.toFixed(2)}
            <br><br>
            <button onclick="removerProduto(${indice})">
                Remover
            </button>
            <hr>
        </div>
        `;
    });

    total.innerHTML =
    "Total: R$ " +
    valorTotal.toLocaleString("pt-BR",{
        minimumFractionDigits:2
    });

    quantidade.innerHTML =
    "Itens: " +
    carrinho.length;
}

function removerProduto(indice){

    carrinho.splice(indice,1);

    atualizarCarrinho();
}

function limparCarrinho(){

    carrinho = [];

    atualizarCarrinho();
}

function finalizarPedido(){

    if(carrinho.length === 0){

        alert("Seu carrinho está vazio.");

        return;
    }

    let mensagem =
    "Olá, gostaria de saber mais.\n\n";

    mensagem +=
    "Pedido NOBRHORA:\n\n";

    let total = 0;

    carrinho.forEach(produto=>{

        mensagem +=
        "• " +
        produto.nome +
        " - R$ " +
        produto.preco.toFixed(2) +
        "\n";

        total += produto.preco;
    });

    mensagem +=
    "\nTotal: R$ " +
    total.toFixed(2);

    const link =
    "https://wa.me/5599920019125?text=" +
    encodeURIComponent(mensagem);

    window.open(link,"_blank");
}