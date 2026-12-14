let productos = [];
let total = 0;

function agregar(nombre, precio) {
    productos.push(nombre + " - S/ " + precio.toFixed(2));
    total = total + precio;
    mostrar();
}

function vaciar() {
    productos = [];
    total = 0;
    mostrar();
}

function mostrar() {
    document.getElementById("cantidad").textContent = productos.length;
    document.getElementById("total").textContent = total.toFixed(2);

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let producto of productos) {
        lista.innerHTML += "<li>" + producto + "</li>";
    }
}

function comprar() {
    if (productos.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }
    document.getElementById("resumen").innerHTML = document.getElementById("lista").innerHTML;
    document.getElementById("totalFinal").textContent = total.toFixed(2);
    document.getElementById("compra").showModal();
}

function cerrar() {
    document.getElementById("compra").close();
}

function confirmar(event) {
    event.preventDefault();
    let cliente = document.getElementById("cliente").value;
    alert("¡Gracias, " + cliente + "! Tu pedido fue registrado 🎮");
    event.target.reset();
    vaciar();
    cerrar();
}