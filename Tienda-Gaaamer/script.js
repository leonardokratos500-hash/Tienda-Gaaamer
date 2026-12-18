let catalogo = {
    Mouse: {
        precio: 30.00,
        specs: ["Sensor óptico de 3200 DPI", "6 botones programables", "Luces RGB", "Conexión USB"]
    },
    Mando: {
        precio: 35.00,
        specs: ["Compatible con PC", "Conexión inalámbrica", "Vibración dual", "Batería recargable"]
    },
    Teclado: {
        precio: 40.90,
        specs: ["Retroiluminación RGB", "Teclas anti-ghosting", "Conexión USB", "Formato completo"]
    },
    Gafas: {
        precio: 45.90,
        specs: ["Realidad virtual", "Ajuste de lentes", "Correa regulable", "Compatible con celular"]
    },
    Carcasa: {
        precio: 20.00,
        specs: ["Panel lateral de vidrio", "Ventilación mejorada", "Puertos USB frontales", "Formato ATX"]
    }
};

let productos = [];
let total = 0;

function agregar(nombre, precio) {
    productos.push(nombre + " - S/ " + precio.toFixed(2));
    total = total + precio;
    mostrar();
    avisar(nombre);
}

function vaciar() {
    productos = [];
    total = 0;
    mostrar();
}

function mostrar() {
    document.getElementById("cantidad").textContent = productos.length;
    document.getElementById("contador").textContent = productos.length;
    document.getElementById("total").textContent = total.toFixed(2);

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let producto of productos) {
        lista.innerHTML += "<li>" + producto + "</li>";
    }
}

let reloj;

function avisar(nombre) {
    let aviso = document.getElementById("aviso");
    aviso.textContent = "🎮 ¡" + nombre + " al carrito!";
    aviso.classList.add("visible");

    clearTimeout(reloj);
    reloj = setTimeout(function () {
        aviso.classList.remove("visible");
    }, 2000);
}

function verSpecs(nombre) {
    let producto = catalogo[nombre];

    document.getElementById("specsTitulo").textContent = nombre;
    document.getElementById("specsPrecio").textContent = "S/ " + producto.precio.toFixed(2);

    let lista = document.getElementById("specsLista");
    lista.innerHTML = "";
    for (let dato of producto.specs) {
        lista.innerHTML += "<li>" + dato + "</li>";
    }

    document.getElementById("specsAgregar").onclick = function () {
        agregar(nombre, producto.precio);
        document.getElementById("specs").close();
    };

    document.getElementById("specs").showModal();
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

function buscar() {
    let texto = document.getElementById("buscador").value.toLowerCase();

    for (let caja of document.querySelectorAll(".producto")) {
        let nombre = caja.querySelector("h3").textContent.toLowerCase();
        caja.style.display = nombre.includes(texto) ? "" : "none";
    }
}
