// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-database.js";

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA9-npAmAqzL2ln9e0mYPbM1NoGm8V7qUk",
  authDomain: "maison-f4dc1.firebaseapp.com",
  databaseURL: "https://maison-f4dc1-default-rtdb.firebaseio.com/",
  projectId: "maison-f4dc1",
  storageBucket: "maison-f4dc1.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let pedidos = [];
let total = 0;

// --- FUNCIONES DE PEDIDOS ---
function agregarPedido(producto, precio) {
  pedidos.push({ producto, precio });
  total += precio;
  mostrarPedidos();
}

function mostrarPedidos() {
  const lista = document.getElementById("lista-pedidos");
  lista.innerHTML = "";
  pedidos.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.producto} - $${p.precio.toFixed(2)}`;
    lista.appendChild(li);
  });
  document.getElementById("total").textContent = total.toFixed(2);
}

function enviarPedido() {
  const mesa = document.getElementById("mesa").value.trim();
  if (!mesa || pedidos.length === 0) {
    alert("Por favor, ingresa el número de mesa y agrega productos 🍽️");
    return;
  }

  const pedido = {
    mesa,
    items: pedidos,
    total,
    hora: new Date().toLocaleString()
  };

  push(ref(db, "pedidos/"), pedido)
    .then(() => {
      alert("✅ Pedido enviado con éxito, ¡gracias!");
      pedidos = [];
      total = 0;
      mostrarPedidos();
      document.getElementById("mesa").value = "";
    })
    .catch((err) => {
      console.error("❌ Error al enviar pedido:", err);
      alert("Hubo un error al enviar tu pedido.");
    });
}

// --- EVENTOS ---
document.addEventListener("DOMContentLoaded", () => {
  // Conectar todos los botones de productos automáticamente
  document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const productDiv = btn.previousElementSibling; // obtiene el div.product-info
      const nombre = productDiv.querySelector(".product-name").textContent;
      const precioText = productDiv.querySelector(".price").textContent.replace("$", "").replace(".", "");
      const precio = parseFloat(precioText);
      agregarPedido(nombre, precio);
    });
  });

  // Botón enviar pedido
  document.querySelector(".enviar-btn").addEventListener("click", enviarPedido);

  // Cambio de pestañas
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
});
