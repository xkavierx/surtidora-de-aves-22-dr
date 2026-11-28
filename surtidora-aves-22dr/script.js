// ==========================================
// DATOS INICIALES DEL MENÚ Y CONFIGURACIÓN
// ==========================================
const DEFAULT_MENU = [
  // Pollo Frito Tradicional
  { id: 1, category: "Pollo Frito", name: "Pollo Frito Entero con Papa Salada", desc: "Doradito y tostadito, acompañado de papa salada.", price: 38000 },
  { id: 2, category: "Pollo Frito", name: "Medio Pollo Frito con Papa Salada", desc: "1/2 pollo frito acompañado de papa salada.", price: 20000 },
  { id: 3, category: "Pollo Frito", name: "Un Cuarto de Pollo con Papa Salada", desc: "1/4 de pollo frito acompañado de papa salada.", price: 11000 },

  { id: 4, category: "Pollo Frito", name: "Pollo Frito Entero con Papa Francesa", desc: "Doradito y tostadito, acompañado de papa francesa.", price: 40000 },
  { id: 5, category: "Pollo Frito", name: "Medio Pollo Frito con Papa Francesa", desc: "1/2 pollo frito acompañado de papa francesa.", price: 21000 },
  { id: 6, category: "Pollo Frito", name: "Un Cuarto de Pollo con Papa Francesa", desc: "1/4 de pollo frito acompañado de papa francesa.", price: 12000 },

  { id: 7, category: "Pollo Frito", name: "Pollo Frito Entero con Papa Criolla", desc: "Doradito y tostadito, acompañado de papa criolla.", price: 40000 },
  { id: 8, category: "Pollo Frito", name: "Medio Pollo Frito con Papa Criolla", desc: "1/2 pollo frito acompañado de papa criolla.", price: 21000 },
  { id: 9, category: "Pollo Frito", name: "Un Cuarto de Pollo con Papa Criolla", desc: "1/4 de pollo frito acompañado de papa criolla.", price: 12000 },

  // Pollo Broaster
  { id: 10, category: "Pollo Broaster", name: "Pollo Broaster Entero", desc: "Crocante pollo broaster entero.", price: 42000 },
  { id: 11, category: "Pollo Broaster", name: "Medio Broaster", desc: "1/2 pollo broaster crocante.", price: 22000 },
  { id: 12, category: "Pollo Broaster", name: "Cuarto Broaster", desc: "1/4 de pollo broaster crocante.", price: 12500 },

  // Combos de Pollo
  { id: 13, category: "Combos", name: "Combo 1 (Pollo Entero)", desc: "1 pollo, papa francesa, papa salada, plátano con queso y bocadillo + gaseosa familiar 1.5L.", price: 48000 },
  { id: 14, category: "Combos", name: "Combo 2 (Pollo y Medio)", desc: "Pollo y medio, papa salada, papa francesa, plátano con queso y bocadillo + gaseosa familiar 1.5L.", price: 66000 },
  { id: 15, category: "Combos", name: "Combo 3 (Dos Pollos)", desc: "2 pollos, papa salada, papa francesa, 1 plátano con queso y bocadillo + gaseosa familiar 1.5L.", price: 82000 },
  { id: 16, category: "Combos", name: "Combo 4 (Medio Pollo)", desc: "Medio pollo, papa salada, papa francesa, plátano con queso y bocadillo + gaseosa familiar 1.5L.", price: 32000 },

  // Carnes y Especialidades
  { id: 17, category: "Carnes y Especialidades", name: "Chuleta Valluna", desc: "Apanada y crocante al estilo tradicional.", price: 24000 },
  { id: 18, category: "Carnes y Especialidades", name: "Pechuga Champiñón", desc: "Pechuga a la plancha bañada en salsa de champiñones.", price: 25000 },
  { id: 19, category: "Carnes y Especialidades", name: "Pechuga Chispita", desc: "Especialidad de la casa gratinada.", price: 26000 },
  { id: 20, category: "Carnes y Especialidades", name: "Pechuga Ranchera", desc: "Pechuga con toque ranchero y acompañamientos.", price: 26000 },
  { id: 21, category: "Carnes y Especialidades", name: "Lomo de Cerdo", desc: "Jugoso lomo de cerdo a la plancha.", price: 24000 },
  { id: 22, category: "Carnes y Especialidades", name: "Lomo Gratinado", desc: "Lomo de cerdo cubierto con queso gratinado.", price: 26000 },
  { id: 23, category: "Carnes y Especialidades", name: "Churrasco", desc: "Corte seleccionado a la parrilla.", price: 29000 },
  { id: 24, category: "Carnes y Especialidades", name: "Churrasco Gratinado", desc: "Churrasco a la parrilla con capa de queso gratinado.", price: 31000 },
  { id: 25, category: "Carnes y Especialidades", name: "Costillitas BBQ", desc: "Costillas de cerdo bañadas en salsa BBQ.", price: 27000 },
  { id: 26, category: "Carnes y Especialidades", name: "Costillas de Ternera", desc: "Tiernas costillas de ternera asadas.", price: 28000 },
  { id: 27, category: "Carnes y Especialidades", name: "Carne Asada", desc: "Carne de res asada al punto.", price: 23000 },
  { id: 28, category: "Carnes y Especialidades", name: "Carne Encebollada", desc: "Carne a la plancha con cebolla sofrita.", price: 24000 },
  { id: 29, category: "Carnes y Especialidades", name: "Sobrebarriga a la Plancha", desc: "Sobrebarriga tierna dorada a la plancha.", price: 24000 },
  { id: 30, category: "Carnes y Especialidades", name: "Sobrebarriga en Salsa", desc: "Sobrebarriga bañada en salsa criolla.", price: 24000 },
  { id: 31, category: "Carnes y Especialidades", name: "Arroz con Pollo", desc: "Clásico arroz con pollo desmechado y verduras.", price: 19000 },

  // Pescados
  { id: 32, category: "Pescados", name: "Mojarra", desc: "Mojarra frita entera bien crocante.", price: 26000 },
  { id: 33, category: "Pescados", name: "Bagre", desc: "Posta de bagre frito.", price: 27000 },
  { id: 34, category: "Pescados", name: "Bagre en Salsa", desc: "Posta de bagre en salsa criolla tradicional.", price: 28000 },
  { id: 35, category: "Pescados", name: "Trucha", desc: "Trucha a la plancha o frita.", price: 26000 },
  { id: 36, category: "Pescados", name: "Trucha Gratinada", desc: "Trucha cubierta con queso fundido.", price: 28000 },
  { id: 37, category: "Pescados", name: "Trucha en Champiñones", desc: "Trucha bañada en cremosa salsa de champiñones.", price: 29000 },

  // Antojos y Rápidas
  { id: 38, category: "Antojos", name: "Alitas BBQ", desc: "Alitas de pollo bañadas en salsa BBQ.", price: 18000 },
  { id: 39, category: "Antojos", name: "Nuggets", desc: "Crujientes nuggets de pollo.", price: 14000 },
  { id: 40, category: "Antojos", name: "Salchipapa", desc: "Papa francesa con salchicha y salsas.", price: 13000 },

  // Sopas
  { id: 41, category: "Sopas", name: "Sopa de Menudencias", desc: "Sopa tradicional casera.", price: 9000 },
  { id: 42, category: "Sopas", name: "Ajiaco", desc: "Ajiaco santafereño tradicional.", price: 16000 },
  { id: 43, category: "Sopas", name: "Mondongo", desc: "Sopa de mondongo bien sustanciosa.", price: 16000 },

  // Porciones
  { id: 44, category: "Porciones", name: "Porción de Papa Francesa", desc: "Crujientes papas a la francesa.", price: 6000 },
  { id: 45, category: "Porciones", name: "Porción de Ensalada", desc: "Ensalada fresca del día.", price: 5000 },
  { id: 46, category: "Porciones", name: "Porción de Yuca", desc: "Yuca cocida o frita.", price: 5000 },
  { id: 47, category: "Porciones", name: "Porción de Arepa", desc: "Arepa tradicional.", price: 3500 },
  { id: 48, category: "Porciones", name: "Plátano con Queso y Bocadillo", desc: "Plátano maduro relleno de queso y bocadillo.", price: 7000 },
  { id: 49, category: "Porciones", name: "Porción de Papa Salada", desc: "Papa salada tradicional.", price: 5000 },
  { id: 50, category: "Porciones", name: "Porción de Patacón", desc: "Patacones crocantes.", price: 5500 },
  { id: 51, category: "Porciones", name: "Porción de Papa Criolla", desc: "Papa criolla doradita.", price: 6000 },
  { id: 52, category: "Porciones", name: "Porción de Arroz", desc: "Arroz blanco suelto.", price: 4500 },

  // Bebidas y Cervezas
  { id: 53, category: "Bebidas", name: "Gaseosa Personal (Ginger / Coca-Cola / Manzana / Colombiana)", desc: "Especifica sabor al pedir.", price: 3500 },
  { id: 54, category: "Bebidas", name: "Gaseosa 1.5L (Ginger / Coca-Cola / Manzana / Colombiana / Quatro)", desc: "Tamaño familiar 1.5 Litros.", price: 7500 },
  { id: 55, category: "Bebidas", name: "Agua", desc: "Botella de agua natural.", price: 3000 },
  { id: 56, category: "Bebidas", name: "Agua con Gas", desc: "Botella de agua con gas.", price: 3500 },
  { id: 57, category: "Bebidas", name: "Cerveza Águila", desc: "Bien fría.", price: 4500 },
  { id: 58, category: "Bebidas", name: "Cerveza Poker", desc: "Bien fría.", price: 4500 },
  { id: 59, category: "Bebidas", name: "Cerveza Club Colombia", desc: "Bien fría.", price: 5500 },
  { id: 60, category: "Bebidas", name: "Cola y Pola", desc: "Refajo tradicional.", price: 4500 },
  { id: 61, category: "Bebidas", name: "Limonada", desc: "Limonada natural refrescante.", price: 5000 },
  { id: 62, category: "Bebidas", name: "Jugo Natural", desc: "En agua o en leche.", price: 6000 }
];

// ==========================================
// ESTADO DE LA APLICACIÓN (LOCALSTORAGE)
// ==========================================
let menuItems = JSON.parse(localStorage.getItem("surtidora_menu")) || DEFAULT_MENU;
let phones = JSON.parse(localStorage.getItem("surtidora_phones")) || {
  tel1: "322 223 6127",
  tel2: "313 453 9206"
};

// Capacidades: 10 entre semana y 7 fin de semana
const MAX_WEEKDAY = 10;
const MAX_WEEKEND = 7;

let isWeekendMode = false;
let reservations = JSON.parse(localStorage.getItem("surtidora_reservations")) || {
  weekday: [],
  weekend: []
};

let cart = [];
let activeCategory = "Todos";

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const dateInput = document.getElementById("res-fecha");
  if (dateInput) {
    dateInput.valueAsDate = new Date();
  }

  updatePhonesUI();
  renderCategories();
  renderMenu();
  updateReservationUI();
  setupEventListeners();
});

// ==========================================
// FORMATEO DE MONEDA Y TELÉFONOS
// ==========================================
function formatCOP(value) {
  return Number(value).toLocaleString("es-CO");
}

function cleanPhoneForHref(phoneStr) {
  return phoneStr.replace(/\D/g, "");
}

function updatePhonesUI() {
  const clean1 = cleanPhoneForHref(phones.tel1);
  const clean2 = cleanPhoneForHref(phones.tel2);

  document.getElementById("display-tel-1").textContent = phones.tel1;
  document.getElementById("display-tel-2").textContent = phones.tel2;
  document.getElementById("link-tel-1").href = `tel:${clean1}`;
  document.getElementById("link-tel-2").href = `tel:${clean2}`;

  document.getElementById("hero-tel-1").textContent = phones.tel1;
  document.getElementById("hero-tel-2").textContent = phones.tel2;
  document.getElementById("call-1").href = `tel:${clean1}`;
  document.getElementById("call-2").href = `tel:${clean2}`;
  document.getElementById("wa-1").href = `https://wa.me/57${clean1}`;
  document.getElementById("wa-2").href = `https://wa.me/57${clean2}`;

  document.getElementById("footer-tel-1").textContent = phones.tel1;
  document.getElementById("footer-tel-2").textContent = phones.tel2;

  const select = document.getElementById("order-line-select");
  select.options[0].value = `57${clean1}`;
  select.options[0].textContent = `Enviar a Línea 1: ${phones.tel1}`;
  select.options[1].value = `57${clean2}`;
  select.options[1].textContent = `Enviar a Línea 2: ${phones.tel2}`;

  document.getElementById("edit-tel-1").value = phones.tel1;
  document.getElementById("edit-tel-2").value = phones.tel2;
}

// ==========================================
// RENDERIZADO DEL MENÚ Y CARRITO
// ==========================================
function renderCategories() {
  const categories = ["Todos", ...new Set(menuItems.map(item => item.category))];
  const tabsContainer = document.getElementById("category-tabs");
  tabsContainer.innerHTML = "";

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `cat-tab ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderMenu();
    });
    tabsContainer.appendChild(btn);
  });
}

function renderMenu() {
  const searchTerm = document.getElementById("search-menu").value.toLowerCase().trim();
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = "";

  const filtered = menuItems.filter(item => {
    const matchesCat = activeCategory === "Todos" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm) || item.desc.toLowerCase().includes(searchTerm);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#57534e;">No se encontraron platos con ese nombre.</p>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <div>
        <span class="menu-cat-badge">${item.category}</span>
        <h3>${item.name}</h3>
        <p class="menu-desc">${item.desc}</p>
      </div>
      <div class="menu-card-footer">
        <span class="price-tag">$${formatCOP(item.price)}</span>
        <button class="btn-add" data-id="${item.id}">+ Agregar</button>
      </div>
    `;
    card.querySelector(".btn-add").addEventListener("click", () => addToCart(item.id));
    grid.appendChild(card);
  });
}

function addToCart(id) {
  const product = menuItems.find(m => m.id === id);
  if (!product) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function changeCartQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-total-nav").textContent = formatCOP(totalAmount);
  document.getElementById("cart-modal-total").textContent = `$${formatCOP(totalAmount)}`;

  const container = document.getElementById("cart-items-container");
  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart">Tu carrito está vacío. Agrega platos del menú.</p>`;
    return;
  }

  container.innerHTML = "";
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div style="font-size:0.85rem; color:#57534e;">$${formatCOP(item.price)} c/u</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn minus">-</button>
        <span><strong>${item.qty}</strong></span>
        <button class="qty-btn plus">+</button>
      </div>
    `;
    row.querySelector(".minus").addEventListener("click", () => changeCartQty(item.id, -1));
    row.querySelector(".plus").addEventListener("click", () => changeCartQty(item.id, 1));
    container.appendChild(row);
  });
}

// ==========================================
// LÓGICA DE RESERVA DE MESAS CON BOOLEANOS
// ==========================================
function getCurrentList() {
  return isWeekendMode ? reservations.weekend : reservations.weekday;
}

function getCurrentMax() {
  return isWeekendMode ? MAX_WEEKEND : MAX_WEEKDAY;
}

function updateReservationUI() {
  const currentList = getCurrentList();
  const maxTables = getCurrentMax();
  const remaining = Math.max(0, maxTables - currentList.length);

  document.getElementById("spots-remaining").textContent = `${remaining} / ${maxTables}`;
  document.getElementById("count-reserved").textContent = currentList.length;

  const listEl = document.getElementById("reserved-list");
  listEl.innerHTML = "";

  if (currentList.length === 0) {
    listEl.innerHTML = `<li class="empty-msg">Aún no hay mesas reservadas en este turno.</li>`;
  } else {
    currentList.forEach((res, index) => {
      const li = document.createElement("li");
      li.textContent = `Mesa #${index + 1}: ${res.nombre} (${res.personas} pers.) - ${res.hora}`;
      listEl.appendChild(li);
    });
  }
}

function handleReservationSubmit(e) {
  e.preventDefault();

  const nombre = document.getElementById("res-nombre").value.trim();
  const documento = document.getElementById("res-documento").value.trim();
  const personas = parseInt(document.getElementById("res-personas").value, 10);
  const fecha = document.getElementById("res-fecha").value;
  const hora = document.getElementById("res-hora").value;
  const notas = document.getElementById("res-notas").value.trim();

  const feedback = document.getElementById("reserva-feedback");
  feedback.classList.remove("hidden", "success", "error");

  // Validar límite máximo de 4 personas por mesa
  if (personas < 1 || personas > 4) {
    feedback.classList.add("error");
    feedback.textContent = "El límite permitido por mesa es de máximo 4 personas.";
    return;
  }

  const currentList = getCurrentList();
  const maxTables = getCurrentMax();

  // BOOLEANO 1: Verificar si ya se repitieron los datos de una mesa ya reservada
  const yaReservo = currentList.some(
    r => r.nombre.toLowerCase() === nombre.toLowerCase() || r.documento.toLowerCase() === documento.toLowerCase()
  );

  if (yaReservo === true) {
    feedback.classList.add("error");
    feedback.textContent = "lo sentimos ya reservaste una mesa no puedes volver a reservar";
    return;
  }

  // BOOLEANO 2: Verificar si aún hay disponibilidad de mesas (10 entre semana / 7 fin de semana)
  const hayDisponibilidad = currentList.length < maxTables;

  if (hayDisponibilidad === false) {
    feedback.classList.add("error");
    feedback.textContent = "Se nos acabaron las reservas, ¿deseas pedir a domicilio o estar en la sala de espera?";
    return;
  }

  // Si hay disponibilidad y no ha reservado antes
  currentList.push({ nombre, documento, personas, fecha, hora, notas });
  localStorage.setItem("surtidora_reservations", JSON.stringify(reservations));

  updateReservationUI();
  feedback.classList.add("success");
  feedback.textContent = "Con mucho gusto guardaremos tu mesa. Te esperamos a esa hora en el mejor restaurante del sur.";
  e.target.reset();
  document.getElementById("res-fecha").valueAsDate = new Date();
  document.getElementById("res-personas").value = 2;
}

// ==========================================
// PANEL DE ADMINISTRACIÓN (CONFIGURACIÓN)
// ==========================================
function renderAdminPrices() {
  const container = document.getElementById("admin-prices-list");
  container.innerHTML = "";

  menuItems.forEach(item => {
    const row = document.createElement("div");
    row.className = "admin-price-row";
    row.innerHTML = `
      <span style="font-size:0.88rem;"><strong>${item.name}</strong></span>
      <input type="number" min="0" step="500" data-id="${item.id}" value="${item.price}">
    `;
    container.appendChild(row);
  });
}

// ==========================================
// EVENT LISTENERS
// ==========================================
function setupEventListeners() {
  // Buscador del menú
  document.getElementById("search-menu").addEventListener("input", renderMenu);

  // Selector Entre Semana / Fin de Semana
  const btnSemana = document.getElementById("btn-tipo-semana");
  const btnFinde = document.getElementById("btn-tipo-finde");

  btnSemana.addEventListener("click", () => {
    isWeekendMode = false;
    btnSemana.classList.add("active");
    btnFinde.classList.remove("active");
    document.getElementById("reserva-feedback").classList.add("hidden");
    updateReservationUI();
  });

  btnFinde.addEventListener("click", () => {
    isWeekendMode = true;
    btnFinde.classList.add("active");
    btnSemana.classList.remove("active");
    document.getElementById("reserva-feedback").classList.add("hidden");
    updateReservationUI();
  });

  // Formulario de reserva
  document.getElementById("form-reserva").addEventListener("submit", handleReservationSubmit);

  // Carrito Modal
  const cartModal = document.getElementById("cart-modal");
  document.getElementById("btn-ver-carrito").addEventListener("click", () => cartModal.classList.remove("hidden"));
  document.getElementById("btn-close-cart").addEventListener("click", () => cartModal.classList.add("hidden"));

  // Enviar pedido por WhatsApp
  document.getElementById("btn-send-whatsapp").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Agrega al menos un producto al carrito.");
      return;
    }
    const name = document.getElementById("order-name").value.trim() || "Cliente";
    const address = document.getElementById("order-address").value.trim() || "Por confirmar";
    const phone = document.getElementById("order-phone").value.trim() || "No indicado";
    const targetWa = document.getElementById("order-line-select").value;

    let msg = `*Nuevo Pedido - Surtidora de Aves 22 DR*%0A`;
    msg += `*Cliente:* ${name}%0A*Dirección:* ${address}%0A*Teléfono:* ${phone}%0A%0A*Detalle del pedido:*%0A`;
    cart.forEach(item => {
      msg += `- ${item.qty}x ${item.name} ($${formatCOP(item.price * item.qty)})%0A`;
    });
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    msg += `%0A*Total:* $${formatCOP(total)}`;

    window.open(`https://wa.me/${targetWa}?text=${msg}`, "_blank");
  });

  // Registrar pedido en página
  document.getElementById("btn-confirm-web-order").addEventListener("click", () => {
    const fb = document.getElementById("order-feedback");
    fb.classList.remove("hidden", "success", "error");

    if (cart.length === 0) {
      fb.classList.add("error");
      fb.textContent = "Tu carrito está vacío.";
      return;
    }

    const name = document.getElementById("order-name").value.trim();
    const address = document.getElementById("order-address").value.trim();
    const phone = document.getElementById("order-phone").value.trim();

    if (!name || !address || !phone) {
      fb.classList.add("error");
      fb.textContent = "Por favor completa tu nombre, dirección y teléfono.";
      return;
    }

    fb.classList.add("success");
    fb.textContent = `¡Gracias ${name}! Tu pedido ha sido registrado. También puedes llamarnos al ${phones.tel1} o ${phones.tel2}.`;
    cart = [];
    updateCartUI();
  });

  // Modal de Contraseña
  const passModal = document.getElementById("password-modal");
  const adminModal = document.getElementById("admin-modal");

  document.getElementById("btn-open-config").addEventListener("click", () => {
    document.getElementById("admin-password-input").value = "";
    document.getElementById("pass-error").classList.add("hidden");
    passModal.classList.remove("hidden");
  });

  document.getElementById("btn-close-pass").addEventListener("click", () => passModal.classList.add("hidden"));
  document.getElementById("btn-close-admin").addEventListener("click", () => adminModal.classList.add("hidden"));

  // Validación de contraseña: mayerjavi1984
  document.getElementById("form-password").addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = document.getElementById("admin-password-input").value;
    if (entered === "mayerjavi1984") {
      passModal.classList.add("hidden");
      document.getElementById("admin-feedback").classList.add("hidden");
      renderAdminPrices();
      adminModal.classList.remove("hidden");
    } else {
      document.getElementById("pass-error").classList.remove("hidden");
    }
  });

  // Guardar teléfonos desde admin
  document.getElementById("btn-save-phones").addEventListener("click", () => {
    const newTel1 = document.getElementById("edit-tel-1").value.trim();
    const newTel2 = document.getElementById("edit-tel-2").value.trim();
    if (newTel1 && newTel2) {
      phones = { tel1: newTel1, tel2: newTel2 };
      localStorage.setItem("surtidora_phones", JSON.stringify(phones));
      updatePhonesUI();
      showAdminFeedback("Números telefónicos actualizados correctamente.");
    }
  });

  // Reiniciar reservas desde admin
  document.getElementById("btn-reset-reservations").addEventListener("click", () => {
    reservations = { weekday: [], weekend: [] };
    localStorage.setItem("surtidora_reservations", JSON.stringify(reservations));
    updateReservationUI();
    showAdminFeedback("Todas las reservas han sido reiniciadas a cero.");
  });

  // Guardar precios desde admin
  document.getElementById("btn-save-prices").addEventListener("click", () => {
    const inputs = document.querySelectorAll("#admin-prices-list input");
    inputs.forEach(inp => {
      const id = Number(inp.dataset.id);
      const val = Number(inp.value);
      const item = menuItems.find(m => m.id === id);
      if (item && !isNaN(val) && val >= 0) {
        item.price = val;
      }
    });
    localStorage.setItem("surtidora_menu", JSON.stringify(menuItems));
    renderMenu();
    updateCartUI();
    showAdminFeedback("Todos los precios del menú han sido actualizados.");
  });
}

function showAdminFeedback(message) {
  const fb = document.getElementById("admin-feedback");
  fb.textContent = message;
  fb.classList.remove("hidden");
}
