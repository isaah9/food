let total = 0;
let count = 0;

function addItem(nome, preco) {
    const lista = document.getElementById("cartList");
    const item = document.createElement("li");

    item.textContent = `${nome} - R$ ${preco.toFixed(2)}`;
    lista.appendChild(item);

    total += preco;
    count++;

    document.getElementById("total").textContent = total.toFixed(2);
    document.getElementById("count").textContent = count;
}

function finalizarCompra() {
    if (count === 0) {
        alert("Carrinho vazio!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    document.getElementById("cartList").innerHTML = "";
    document.getElementById("total").textContent = "0.00";
    document.getElementById("count").textContent = "0";

    total = 0;
    count = 0;
}