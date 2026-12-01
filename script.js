

const productos = [
    // CAMISETAS
    { id: 1, nombre: "Camiseta Nike Dri-Fit Blanca", marca: "Nike", precio: 85000, categoria: "Camisetas", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600", tallas: "S - XL" },
    { id: 2, nombre: "Camiseta Adidas Training ", marca: "Adidas", precio: 80000, categoria: "Camisetas", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600", tallas: "S - XL" },
    { id: 3, nombre: "Camiseta Puma Gym negra", marca: "Puma", precio: 75000, categoria: "Camisetas", img: "https://espaciogt.com/cdn/shop/files/D_NQ_NP_750900-MLM81396850082_122024-O.webp?v=1745386865&width=1445", tallas: "S - XL" },

    // SUDADERAS
    { id: 4, nombre: "camiseta Wilson Negra", marca: "Wilson", precio: 75000, categoria: "camiseta", img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600", tallas: "S - XL" },
    { id: 5, nombre: "Sudadera Hoodie Nike Naranja", marca: "Nike", precio: 150000, categoria: "Sudaderas", img: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600", tallas: "S - XL" },
    { id: 6, nombre: "Sudadera Hoodie Adidas Gris", marca: "Adidas", precio: 140000, categoria: "Sudaderas", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600", tallas: "S - XL" },
    { id: 6, nombre: "camiseta deportiva para hombre", marca: "EVERLAS", precio: 73000, categoria: "Sudaderas", img: "https://i5.walmartimages.com/asr/5b37df87-6ac4-4e92-b109-ef2345c801fc.42be3cbe6e3b2ea783965adb3af76def.jpeg", tallas: "S - XL" },

    // PANTALONETAS
    { id: 7, nombre: "Pantaloneta Nike Negra Deportiva", marca: "Nike", precio: 70000, categoria: "Pantalonetas", img: "https://http2.mlstatic.com/D_NQ_NP_834434-MCO46091185654_052021-F.jpg", tallas: "S - XL" },
    { id: 8, nombre: "Pantaloneta Everlast Azul Deportiva", marca: "Everlast", precio: 85000, categoria: "Pantalonetas", img: "https://www.deportica.com/wp-content/uploads/2022/07/EV5BXFM993.jpg", tallas: "S - XL" },
    { id: 9, nombre: "Pantaloneta Wilson Gris Deportiva", marca: "Wilson", precio: 65000, categoria: "Pantalonetas", img: "https://img01.ztat.net/article/spp-media-p1/db1a1945b7e4409c9d3b6f1213251e0e/846fd5e1680e448c892ae5e5c64e413e.jpg?imwidth=762&filter=packshot", tallas: "S - XL" },

    // LEGGINGS
    { id: 10, nombre: "Leggings Under Armour gris", marca: "Under Armour", precio: 55000, categoria: "Leggings", img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600", tallas: "XS - L" },
    { id: 11, nombre: "Leggings Nike Pro Negros", marca: "Nike", precio: 50000, categoria: "Leggings", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600", tallas: "XS - L" },
    { id: 15, nombre: "esqueleto multicolores para mujer", marca: "Nike", precio: 50000, categoria: "Leggings", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=500" },

    // GORRAS
    { id: 12, nombre: "Gorra Nike gris Deportiva", marca: "Nike", precio: 54000, categoria: "Gorras", img: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600", tallas: "Talla Unica" },
    { id: 13, nombre: "Gorra Adidas Blanca Deportiva", marca: "Adidas", precio: 60000, categoria: "Gorras", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600", tallas: "Talla Unica" },
    { id: 14, nombre: "esqueleto Deportivo rojo", marca: "Puma", precio: 45000, categoria: "Gorras", img: "https://tse2.mm.bing.net/th/id/OIP.uWfr1ERvEmptGEivgs2A7wHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", tallas: "Talla Unica" },

    // CHAQUETAS
    { id: 15, nombre: "Chaqueta Deportiva Nike Negra", marca: "Nike", precio: 95000, categoria: "Chaquetas", img: "https://static.dafiti.com.co/p/nike-5746-2873702-1-product.jpg", tallas: "S - XL" },
    { id: 16, nombre: "sudadera deportiva adidas mujer", marca: "Adidas", precio: 170000, categoria: "sudadera", img: "https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/18fbcc4ac1e040858631ab4f00ce66f0_9366/sudadera-team-sports.jpg", tallas: "S - XL" },

    // CALZADO
    { id: 17, nombre: "Tenis Nike Running Rojos", marca: "Nike", precio: 280000, categoria: "Calzado", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", tallas: "36 - 44" },
    { id: 18, nombre: "Tenis Adidas Running marron", marca: "Adidas", precio: 260000, categoria: "Calzado", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600", tallas: "36 - 44" }
];

// PLANES DE ENTRENAMIENTO
const planes = [
    { nombre: "Plan Basico", precio: 90000, desc: "Rutina personalizada mensual<br>Plan de alimentacion general<br>Seguimiento 1 vez al mes" },
    { nombre: "Plan Pro", precio: 150000, desc: "Rutina 100% personalizada<br>Dieta segun tu meta<br>Seguimiento semanal" },
    { nombre: "Plan Elite", precio: 250000, desc: "Todo lo del Plan Pro<br>Clases en vivo 3 veces por semana<br>10% descuento en ropa" }
];

// FORMATO DE PRECIO COLOMBIANO
function formatoPrecio(n) { return "$" + n.toLocaleString('es-CO'); }

// MOSTRAR PRODUCTOS - SIRVE PARA INDEX Y CATALOGO
function cargarProductos(filtro = "Todos") {
    const contenedor = document.getElementById("listaProductos");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    let filtrados;
    if (filtro === "Todos" || filtro === "General" || filtro === "Wilson") {
        filtrados = filtro === "Todos" ? productos : productos.filter(p => p.categoria === filtro);
    } else {
        filtrados = productos.filter(p => p.nombre.toLowerCase().includes(filtro.toLowerCase().slice(0, -1)));
    }

    filtrados.forEach(p => {
        // ... resto igual
    });
}

}
filtrados.forEach(p => {
    const d = document.createElement("div");
    d.className = "card";
    d.innerHTML = `<img src="${p.img}" alt="${p.nombre}"><h4>${p.nombre}</h4><p>${p.marca} | Tallas: ${p.tallas}</p><p>Categoria: ${p.categoria}</p><div class="price">${formatoPrecio(p.precio)}</div><button class="btn2" onclick="agregarCarrito(${p.id})">Agregar</button>`;
    c.appendChild(d);
});
}

// MOSTRAR PLANES
function cargarPlanes() {
    const c = document.getElementById("listaPlanes");
    if (!c) return;
    c.innerHTML = "";
    planes.forEach(plan => {
        const d = document.createElement("div");
        d.className = "card";
        d.innerHTML = `<h4>${plan.nombre}</h4><p>${plan.desc}</p><div class="price">${formatoPrecio(plan.precio)} / mes</div><button class="btn2" onclick="elegirPlan('${plan.nombre}')">Quiero este plan</button>`;
        c.appendChild(d);
    });
}

// CARRITO CON sessionStorage
function agregarCarrito(id) {
    let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];
    const prod = productos.find(p => p.id === id);
    carrito.push(prod);
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarCarrito();
    alert(prod.nombre + " agregado al carrito");
}

function actualizarCarrito() {
    let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];
    const s = document.getElementById("contadorCarrito");
    if (s) s.textContent = carrito.length;
    const lista = document.getElementById("carritoLista");
    if (lista) {
        if (carrito.length === 0) { lista.innerHTML = "<p>Tu carrito esta vacio.</p>"; }
        else {
            lista.innerHTML = "";
            let total = 0;
            carrito.forEach((p, i) => {
                total += p.precio;
                lista.innerHTML += `<p>${p.nombre} - ${formatoPrecio(p.precio)} <button onclick="eliminarDelCarrito(${i})">X</button></p>`;
            });
            lista.innerHTML += `<hr><b>Total: ${formatoPrecio(total)}</b><br><br><button class="btn2" onclick="vaciarCarrito()">Vaciar carrito</button>`;
        }
    }
}

function eliminarDelCarrito(i) {
    let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];
    carrito.splice(i, 1);
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarCarrito();
}

function vaciarCarrito() {
    sessionStorage.removeItem("carrito");
    actualizarCarrito();
}

// PLAN ELEGIDO
function elegirPlan(n) {
    sessionStorage.setItem("planElegido", n);
    alert("Elegiste " + n + ". ¡Bienvenido al equipo!");
}

// BIENVENIDA CON EL NOMBRE DEL USUARIO
function mostrarBienvenida() {
    const n = sessionStorage.getItem("nombreUsuario");
    const d = document.getElementById("bienvenida");
    if (d && n) { d.textContent = "Hola " + n + ", bienvenido a NO PAIN NO GAIN"; d.style.display = "block"; }
}

// FORMULARIO DE CONTACTO
function enviarFormulario(e) {
    e.preventDefault();
    const n = document.getElementById("nombre").value;
    const m = document.getElementById("mensaje").value;
    sessionStorage.setItem("nombreUsuario", n);
    sessionStorage.setItem("ultimoMensaje", m);
    alert("Gracias " + n + ", tu mensaje fue guardado.");
    window.location.href = "index.html";
}

// CUANDO CARGA LA PAGINA
document.addEventListener("DOMContentLoaded", () => {
    // Leemos lo que viene en la URL: ?categoria=Camisetas
    const params = new URLSearchParams(window.location.search);
    const categoriaURL = params.get('categoria');

    if (categoriaURL) {
        cargarProductos(categoriaURL); // Si viene de un botón, filtra por esa
    } else {
        cargarProductos('Todos'); // Si entras directo, muestra todo
    }

    cargarPlanes();
    actualizarCarrito();
    mostrarBienvenida();
});
