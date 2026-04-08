// INICIALIZAR ICONOS
lucide.createIcons();

// DATOS DE EJEMPLO
const catalogData = [
    { name: "Elegancia Eterna", img: "diamond-jewelry-1", desc: "Diamantes puros." },
    { name: "Oro Puro", img: "gold-jewelry-2", desc: "Oro de 18 quilates." },
    { name: "Minimalismo", img: "minimalist-jewelry-3", desc: "Sutileza artesanal." }
];

const productsData = [
    { name: "Anillo Solitario", price: "$1,200", img: "diamond-ring-4" },
    { name: "Collar Perlas", price: "$850", img: "pearl-necklace-5" },
    { name: "Reloj Rose Gold", price: "$2,500", img: "luxury-watch-8" }
];

// LOGIN SIMULADO
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('auth-gateway').classList.add('hidden');
    loadContent();
});

// NAVEGACIÓN ENTRE SECCIONES
function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById('view-' + viewId).classList.remove('hidden');
}

// CARGAR CONTENIDO DINÁMICO
function loadContent() {
    const catalogHtml = catalogData.map(item => `
        <div class="group cursor-pointer">
            <div class="aspect-[3/4] overflow-hidden mb-6">
                <img src="https://picsum.photos/seed/${item.img}/800/1000" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000">
            </div>
            <h4 class="font-serif text-2xl mb-2">${item.name}</h4>
            <p class="text-sm text-gray-500">${item.desc}</p>
        </div>
    `).join('');
    document.getElementById('catalog-container').innerHTML = catalogHtml;

    const shopHtml = productsData.map(p => `
        <div class="group">
            <div class="aspect-square bg-white overflow-hidden mb-6 relative shadow-sm">
                <img src="https://picsum.photos/seed/${p.img}/600/600" class="w-full h-full object-cover">
                <button class="absolute bottom-0 left-0 right-0 bg-black text-white py-4 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">Añadir al Carrito</button>
            </div>
            <h5 class="text-lg font-serif">${p.name}</h5>
            <p class="text-gray-900">${p.price}</p>
        </div>
    `).join('');
    document.getElementById('shop-container').innerHTML = shopHtml;
}

// LÓGICA DEL CHAT
function toggleChat() {
    const chat = document.getElementById('chat-container');
    chat.classList.toggle('hidden');
}

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    if (!input.value) return;

    // Mensaje del usuario
    messages.innerHTML += `<div class="bg-gray-200 p-2 rounded-lg ml-8 text-right">${input.value}</div>`;
    const userText = input.value;
    input.value = '';

    // Respuesta simulada (Para usar Gemini real necesitas una API Key y un servidor)
    setTimeout(() => {
        messages.innerHTML += `<div class="bg-black text-white p-2 rounded-lg mr-8">¡Hola! Como asistente de LC Joyas, te confirmo que esa pieza es de oro puro. ¿Deseas ver más?</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 1000);
}