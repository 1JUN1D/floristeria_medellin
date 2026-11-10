// ===================================
// FUNCIONES DEL CATÁLOGO
// Familia en Pétalos
// ===================================

let currentFilter = 'all';
let currentSearch = '';

// Cargar productos al iniciar
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    initScrollTop();
    scheduleExpiryRefresh();
});

// Si alguien tiene la página abierta cuando vence una oferta, se vuelve a pintar con el precio normal
function scheduleExpiryRefresh() {
    if (typeof getPromoEnd !== 'function') return;
    const ends = products.map(getPromoEnd).filter(e => e !== null);
    if (!ends.length) return;
    const wait = Math.min(...ends) - Date.now() + 1000;
    if (wait > 0 && wait < 2147483647) setTimeout(() => { renderProducts(); scheduleExpiryRefresh(); }, wait);
}

// Renderizar productos
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const counter = document.getElementById('resultsCounter');
    const emptyState = document.getElementById('emptyState');

    grid.innerHTML = '';

    // Aplicar filtro por categoría
    let filtered = currentFilter === 'all'
        ? [...products]
        : products.filter(p => p.category.toLowerCase().includes(currentFilter.toLowerCase()));

    // Aplicar búsqueda por nombre o código
    if (currentSearch.trim() !== '') {
        const term = currentSearch.toLowerCase().trim();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(term) ||
            String(p.code).toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term)
        );
    }

    // Ordenar por filas: económico · medio · alto (ver arrangeByPriceRows)
    filtered = arrangeByPriceRows(filtered, products);

    if (filtered.length === 0) {
        emptyState.classList.add('active');
        counter.innerHTML = '';
        return;
    }

    emptyState.classList.remove('active');
    counter.innerHTML = `Mostrando <strong>${filtered.length}</strong> productos`;

    filtered.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// --- ORDEN POR FILAS: económico · medio · alto ---
// Todo el catálogo se divide en tres partes iguales por precio (económicos, medios y altos).
// Cada fila de la cuadrícula lleva uno de cada uno: 1.ª posición económico, 2.ª medio y 3.ª alto,
// así el cliente ve desde el principio opciones de todos los precios y no solo las más baratas.
function getPriceTierMap(all) {
    const sorted = [...all].sort((a, b) => getCurrentPrice(a) - getCurrentPrice(b));
    const map = {};
    sorted.forEach((p, i) => { map[p.id] = Math.min(2, Math.floor((3 * i) / sorted.length)); });
    return map;
}
function arrangeByPriceRows(list, all) {
    const tiers = getPriceTierMap(all);
    const groups = [[], [], []];
    [...list].sort((a, b) => getCurrentPrice(a) - getCurrentPrice(b))
        .forEach(p => groups[tiers[p.id] ?? 1].push(p));
    // Si a un grupo se le acaban los productos, se completa la fila con el grupo más cercano
    const fallback = [[1, 2], [2, 0], [1, 0]];
    const out = [];
    while (groups.some(g => g.length)) {
        for (let slot = 0; slot < 3; slot++) {
            const g = groups[slot].length ? groups[slot] : fallback[slot].map(i => groups[i]).find(x => x.length);
            if (!g) break;
            out.push(g.shift());
        }
    }
    return out;
}

// ¿La promoción del producto sigue vigente?
function isPromoActive(product) {
    return typeof getPromoEnd === 'function' && getPromoEnd(product) !== null;
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);

    const promoActive = isPromoActive(product);
    if (promoActive) card.classList.add('product-card--promo');
    const promoRibbon = promoActive
        ? `<span class="promo-ribbon">${product.promo.label || 'En promoción'}</span>`
        : '';
    const promoNote = promoActive
        ? `<span class="promo-note">${product.promo.note || (product.promo.weekly ? 'Precio especial hasta el domingo' : 'Precio especial hasta el ' + formatPromoDate(product.promo.until))}</span>`
        : '';
    const oldPriceHtml = promoActive && product.promo.oldPrice
        ? `<span class="price-old">Antes ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.promo.oldPrice)}</span>`
        : '';

    const formattedPrice = new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(getCurrentPrice(product));

    card.innerHTML = `
        <div class="product-image-container" onclick="openLightbox('${product.image}', 'COD_${product.code} - ${product.name}', '${formattedPrice}')">
            ${promoRibbon}
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="zoom-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
                </svg>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <div>
                    <span class="price-label">${promoActive ? 'Precio promoción' : 'Precio'}</span>
                    ${oldPriceHtml}
                    <div class="product-price">${formattedPrice}</div>
                    ${promoNote}
                    <span class="product-badge">COD_${product.code}</span>
                </div>
                <a href="#" class="btn-order" onclick="orderProduct('COD_${product.code}', '${product.name}', ${getCurrentPrice(product)}, '${product.image}'); return false;">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    Pedir
                </a>
            </div>
        </div>
    `;

    return card;
}

// Formatear fecha de fin de promoción (ej: "21 de septiembre")
function formatPromoDate(iso) {
    return new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });
}

// Filtrar productos
function filterProducts(category) {
    currentFilter = category;

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }

    renderProducts();
    document.getElementById('productsGrid').scrollIntoView({ behavior: 'smooth' });
}

// Buscar productos
function searchProducts() {
    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClear');
    currentSearch = input.value;
    clearBtn.style.display = currentSearch ? 'block' : 'none';
    renderProducts();
}

// Limpiar búsqueda
function clearSearch() {
    const input = document.getElementById('searchInput');
    input.value = '';
    currentSearch = '';
    document.getElementById('searchClear').style.display = 'none';
    renderProducts();
    input.focus();
}

// Abrir lightbox
function openLightbox(image, title, price) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxPrice = document.getElementById('lightboxPrice');

    lightboxImage.src = image;
    lightboxTitle.textContent = title;
    lightboxPrice.textContent = price;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Cerrar lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Ordenar producto - envía mensaje a WhatsApp con código, nombre, precio y URL de la foto
function orderProduct(code, name, price, image) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'product_order', {
            'event_category': 'Catalog',
            'event_label': code,
            'value': price,
            'product_name': name
        });
    }

    const formattedPrice = new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(price);

    // Construir URL absoluta de la foto
    let photoLine = '';
    if (image) {
        try {
            const photoUrl = new URL(image, document.baseURI).href;
            photoLine = `\nFoto: ${photoUrl}`;
        } catch (e) {
            photoLine = `\nFoto: ${image}`;
        }
    }

    const message = `Hola, me interesa el ramo *${code} - ${name}* con un precio de ${formattedPrice}. ¿Podrían darme más información?${photoLine}`;
    const whatsappUrl = `https://wa.me/573108970263?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Scroll to top
function initScrollTop() {
    const scrollBtn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Cerrar lightbox con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});
