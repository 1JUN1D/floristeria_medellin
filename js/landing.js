// ===================================
// LANDING PAGE JS - Familia en Pétalos Medellín
// Catálogo con prioridad por categoría + Conversiones Google Ads
// ===================================

// --- DATOS DEL CATÁLOGO COMPLETO ---
const products = [
    { id: 1, code: "001", category: "Anchetas con Peluche", tags: ["arreglos", "cumpleaños", "chocolates"], name: "Abrazo de Osito", description: "Un oso grande y suave que se queda abrazado para siempre, acompañado de bombones finos, fruta fresca y globos que llenan el espacio de celebración. El regalo que ella vuelve a sentir cada vez que lo ve en su cuarto.", price: 437500, image: "assets/catalog/1.webp" },
    { id: 2, code: "002", category: "Anchetas con Peluche", tags: ["arreglos", "cumpleaños", "chocolates"], name: "Ternura Gris", description: "Peluche de mirada dulce con moño, bombonera brillante y globo de confeti en tonos pastel. Perfecto para decirle lo que sientes sin tener que buscar las palabras.", price: 243750, image: "assets/catalog/2.webp" },
    { id: 3, code: "003", category: "Desayunos Sorpresa", tags: ["rosas", "girasoles", "arreglos", "chocolates"], name: "Brindis de Enamorados", description: "Bandeja en madera con flores frescas, fruta roja, vino y chocolates para compartir. Una mañana que deja de ser un día cualquiera y se convierte en la historia que van a contar por años.", price: 312500, image: "assets/catalog/3.webp" },
    { id: 4, code: "004", category: "Anchetas con Flores", tags: ["rosas", "arreglos", "cumpleaños"], name: "Explosión de Consentimiento", description: "Rosas rojas rodeadas de labiales, brillos, perfume y un peluche que la desarma por completo. El detalle más grande del catálogo, para la que merece sentirse la más importante del mundo.", price: 750000, image: "assets/catalog/4.webp" },
    { id: 5, code: "005", category: "Anchetas con Flores", tags: ["rosas", "arreglos"], name: "Cofre de Manzanas y Rosas", description: "Rosas rojas y fruta fresca en cofre de madera, con osito coronado y globos de corazón flotando arriba. Un regalo que se ve, se huele y se saborea al mismo tiempo.", price: 262500, image: "assets/catalog/5.webp" },
    { id: 6, code: "006", category: "Anchetas con Peluche", tags: ["rosas", "arreglos"], name: "Te Quiero Conmigo", description: "Rosas rojas envueltas en papel de gala con un osito que sostiene un corazón. Pequeño en tamaño y enorme en intención, ideal para ese \"pensé en ti\" que no necesita fecha especial.", price: 125000, image: "assets/catalog/6.webp" },
    { id: 7, code: "007", category: "Girasoles", tags: ["girasoles", "arreglos"], name: "Buenos Días, Sol", description: "Girasoles abiertos con nube de gypsophila y un mensaje que ilumina el día completo. La forma más honesta de decir gracias, ánimo o simplemente \"te quieren\".", price: 87500, image: "assets/catalog/7.webp", promo: { label: "Oferta solo hoy", price: 55000, oldPrice: 87500, until: "2026-10-17T23:59:59-05:00", note: "Precio especial solo hoy 17 de octubre" } },
    { id: 8, code: "008", category: "Girasoles con Chocolates", tags: ["girasoles", "arreglos", "chocolates"], name: "Sol con Ferrero", description: "Girasoles en corona alrededor de un corazón de Ferrero Rocher, con eucalipto y toques azules. Alegría y dulzura en el mismo gesto, para quien te alegra a ti todos los días.", price: 225000, image: "assets/catalog/8.webp" },
    { id: 9, code: "009", category: "Rosas y Girasoles", tags: ["rosas", "girasoles", "arreglos"], name: "Fuego y Sol", description: "Rosas rojas apretadas alrededor de un girasol central sobre papel negro y dorado. La combinación que une pasión y alegría, imposible de ignorar en el momento de la entrega.", price: 175000, image: "assets/catalog/9.webp" },
    { id: 10, code: "010", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Reina del Día", description: "Rosas rojas y rosadas con corona y corazón de cristal en el centro, envueltas en rojo con filo dorado. Para la que siempre se pone de última y hoy le toca sentirse primera.", price: 225000, image: "assets/catalog/10.webp" },
    { id: 11, code: "011", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Clásico que Nunca Falla", description: "Rosas rojas con hypericum y follaje dorado en papel rojo rematado con moño de gala. La respuesta segura cuando quieres acertar sin pensarlo dos veces.", price: 112500, image: "assets/catalog/11.webp" },
    { id: 12, code: "012", category: "Combinación de Rosas", tags: ["rosas", "arreglos"], name: "Dulce Fucsia", description: "Rosas fucsia entre pompones blancos y rosados, envueltas en rojo con acabado dorado. Fresco, femenino y perfecto para llegar de sorpresa a la oficina o a la casa.", price: 81250, image: "assets/catalog/12.webp" },
    { id: 13, code: "013", category: "Cajas de Rosas", tags: ["rosas", "arreglos"], name: "Domo de Pasión", description: "Cúpula compacta de rosas rojas con gypsophila, base elegante y tarjeta con tu dedicatoria. Un detalle que se queda de adorno y sigue hablando por ti muchos días después.", price: 275000, image: "assets/catalog/13.webp" },
    { id: 14, code: "014", category: "Anchetas con Peluche", tags: ["arreglos", "chocolates", "cumpleaños"], name: "Cofre de Ternura", description: "Osito crema con corazón de bombones dentro de una caja transparente lista para entregar. Delicado, limpio y directo al corazón, no necesita presentación.", price: 187500, image: "assets/catalog/14.webp" },
    { id: 15, code: "015", category: "Anchetas con Flores", tags: ["rosas", "arreglos"], name: "Mi Princesa", description: "Rosas rojas y fruta fresca en cofre de madera, con peluche coronado, globo Te Amo y tu mensaje escrito. El regalo con el que se quiebra cualquier resistencia.", price: 300000, image: "assets/catalog/15.webp" },
    { id: 16, code: "016", category: "Anchetas con Flores", tags: ["arreglos", "cumpleaños", "chocolates"], name: "Rosé y Margaritas", description: "Margaritas fucsia, corazón de bombones y una copa de espumoso rosé junto a un osito suave. Para celebrar entre amigas, cerrar un logro o simplemente consentirla porque sí.", price: 237500, image: "assets/catalog/16.webp" },
    { id: 17, code: "017", category: "Rosas con Chocolates", tags: ["rosas", "arreglos", "chocolates"], name: "Noche de Ferrero", description: "Rosas rojas y margaritas sobre papel negro con dorado, coronadas por Ferrero Rocher y globo de corazón. Elegante, sabroso y con el punto justo de romanticismo.", price: 175000, image: "assets/catalog/17.webp" },
    { id: 18, code: "018", category: "Anchetas con Peluche", tags: ["rosas", "arreglos", "chocolates", "cumpleaños"], name: "Doble Compañía", description: "Dos ositos, rosas rojas y chocolates finos en cofre de madera con acabado azul. El regalo ideal para él, para papá o para celebrar una fecha en familia.", price: 275000, image: "assets/catalog/18.webp" },
    { id: 19, code: "019", category: "Rosas y Girasoles", tags: ["rosas", "girasoles", "arreglos", "chocolates"], name: "Sol y Pasión", description: "Girasoles y rosas rojas en presentación vertical con bombones y moño de raso. Un detalle esbelto, fácil de cargar y muy fotogénico en el momento de entregarlo.", price: 125000, image: "assets/catalog/19.webp" },
    { id: 20, code: "020", category: "Anchetas con Flores", tags: ["rosas", "arreglos", "cumpleaños", "chocolates"], name: "Eres Mi Favorita", description: "Oso suave, rosas rojas, bombones y globos que dicen exactamente lo que sientes. Una entrega que detiene la oficina y se vuelve la historia del día.", price: 350000, image: "assets/catalog/20.webp" },
    { id: 21, code: "021", category: "Girasoles", tags: ["girasoles", "arreglos"], name: "Campo de Sol", description: "Girasoles generosos entre claveles rosados y gypsophila, envueltos en papel rosa suave. Un ramo imponente que transmite alegría antes de que alcance a leer la tarjeta.", price: 325000, image: "assets/catalog/21.webp" },
    { id: 22, code: "022", category: "Rosas y Girasoles", tags: ["rosas", "girasoles", "arreglos"], name: "Sombrerera Solar", description: "Girasoles y rosas rojas montados en sombrerera negra con moño de raso. Llega listo para poner en la mesa, sin florero y sin complicaciones.", price: 186000, image: "assets/catalog/22.webp" },
    { id: 23, code: "023", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Amor Sin Medida", description: "Un mar de rosas rojas bordeado de gypsophila sobre papel negro mate. Para propuestas, aniversarios grandes y momentos que no admiten término medio.", price: 621000, image: "assets/catalog/23.webp" },
    { id: 24, code: "024", category: "Rosas y Girasoles", tags: ["rosas", "girasoles", "arreglos"], name: "Sol de Media Tarde", description: "Girasoles con rosas rojas y gypsophila en papel negro con borde blanco. Alegre y romántico al mismo tiempo, acierta con mamá, con la pareja o con una amiga.", price: 101000, image: "assets/catalog/24.webp" },
    { id: 25, code: "025", category: "Cajas de Rosas con Chocolates", tags: ["rosas", "arreglos", "chocolates"], name: "Cofre Negro con Ferrero", description: "Rosas rojas sobre cama de gypsophila en caja negra con moño dorado y bombones Ferrero. Sobrio, elegante y con el detalle dulce que remata el gesto.", price: 153000, image: "assets/catalog/25.webp" },
    { id: 26, code: "026", category: "Combinación de Rosas", tags: ["rosas", "arreglos"], name: "Sencillo y Sincero", description: "Rosas rojas entre margaritas blancas en papel crema con moño de organza. La opción cómoda para decir gracias, perdón o \"me acordé de ti\".", price: 69000, image: "assets/catalog/26.webp", promo: { label: "Oferta solo hoy", price: 55000, oldPrice: 69000, until: "2026-10-17T23:59:59-05:00", note: "Precio especial solo hoy 17 de octubre" } },
    { id: 27, code: "027", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Rojo Profundo", description: "Rosas rojas envueltas en nube de gypsophila y papel negro mate. El ramo clásico de aniversario, con la presentación que lo hace ver el doble de valioso.", price: 148000, image: "assets/catalog/27.webp" },
    { id: 28, code: "028", category: "Rosas con Chocolates", tags: ["rosas", "arreglos", "chocolates"], name: "Jardín de Ferrero", description: "Rosas rosadas, lirios blancos y astromelias en presentación de árbol sobre base de follaje, con corazón de Ferrero Rocher y lazo rosa dorado. Elegante, dulce y listo para lucirse en la mesa sin necesidad de florero.", price: 187500, image: "assets/catalog/28.webp" },
    { id: 29, code: "029", category: "Combinación de Rosas", tags: ["rosas", "arreglos"], name: "Love en Rosa", description: "Rosas rosadas y blancas entre astromelias y eucalipto, envueltas en papel rosa con letras de amor y rematadas con moño negro. Fresco y romántico, ideal para una sorpresa que se ve tan bien como huele.", price: 187500, image: "assets/catalog/29.webp" },
    { id: 30, code: "030", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Rojo y Blanco", description: "Rosas rojas con crisantemos blancos y solidago dorado en papel rosa con filo dorado y moño rojo. Un ramo sencillo y de buen tamaño para decir gracias, felicitar o recordarle que piensas en ella.", price: 69000, image: "assets/catalog/30.webp", promo: { label: "Oferta solo hoy", price: 55000, oldPrice: 69000, until: "2026-10-17T23:59:59-05:00", note: "Precio especial solo hoy 17 de octubre" } },
    { id: 31, code: "031", category: "Girasoles", tags: ["girasoles", "arreglos"], name: "Sol Radiante", description: "Girasoles grandes con margaritas amarillas y solidago, envueltos en papel negro y amarillo con moño de raso. Alegría pura en un ramo que llena de luz cualquier espacio desde el momento de la entrega.", price: 56000, image: "assets/catalog/31.webp", promo: { label: "Oferta solo hoy", price: 55000, oldPrice: 56000, until: "2026-10-17T23:59:59-05:00", note: "Precio especial solo hoy 17 de octubre" } },
    { id: 32, code: "032", category: "Lirios", tags: ["lirios", "arreglos"], name: "Lirios de Primavera", description: "Lirios rosados y snapdragons entre solidago y follaje, envueltos en papel kraft con cinta de corazones. Un ramo alto y delicado que sigue abriendo sus flores durante días después de llegar.", price: 187500, image: "assets/catalog/32.webp" },
    { id: 33, code: "033", category: "Combinación de Rosas", tags: ["rosas", "arreglos", "cumpleaños"], name: "Sueño Lila", description: "Rosas blancas entre crisantemos lila y margaritas moradas, envueltas en papel lavanda con filo dorado y corazones, rematado con moño negro. Delicado y diferente, para sorprender a quien ama los tonos suaves y los detalles con estilo.", price: 150000, image: "assets/catalog/33.webp" },
    { id: 34, code: "034", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Orgullo de Grado", description: "Rosas rojas con nube de gypsophila en papel negro con birretes dorados, coronado por un diploma con mini birrete. El ramo perfecto para celebrar su grado y decirle lo orgulloso que estás de todo lo que logró.", price: 187500, image: "assets/catalog/34.webp" },
    { id: 35, code: "035", category: "Lirios", tags: ["lirios", "arreglos"], name: "Pureza de Lirios", description: "Lirios blancos abiertos entre margaritas, snapdragons y follaje verde, envueltos en papel transparente con moño de raso rosado. Elegante y sereno, para dar gracias, acompañar o decir te admiro sin necesidad de palabras.", price: 125000, image: "assets/catalog/35.webp" },
    { id: 36, code: "036", category: "Combinación de Rosas", tags: ["rosas", "arreglos"], name: "Turquesa Real", description: "Rosas blancas con solidago, gypsophila y snapdragons blancos en papel turquesa con filos dorados y moño dorado. Un ramo fresco y distinto que se roba todas las miradas desde el momento en que llega.", price: 88000, image: "assets/catalog/36.webp" },
    { id: 37, code: "037", category: "Combinación de Rosas", tags: ["rosas", "lirios", "arreglos", "cumpleaños"], name: "Dulce Encanto", description: "Rosas rosadas y un lirio blanco entre snapdragons, gypsophila y solidago, en papel blanco con puntos dorados y moño rosado. Romántico y luminoso, ideal para un cumpleaños, un aniversario o un te quiero cualquier día.", price: 113000, image: "assets/catalog/37.webp" },
    { id: 38, code: "038", category: "Gerberas", tags: ["arreglos", "cumpleaños"], name: "Alegría Fucsia", description: "Gerberas fucsia con una rosa rosada, snapdragons y gypsophila en caja redonda de terciopelo rosado. Un arreglo compacto y lleno de color que alegra el escritorio, la mesa de noche o la habitación de quien lo recibe.", price: 84000, image: "assets/catalog/38.webp" },
    { id: 39, code: "039", category: "Orquídeas y Rosas", tags: ["orquideas", "rosas", "arreglos"], name: "Grado entre Orquídeas", description: "Orquídeas cymbidium rosadas decoradas con perlas, rosas rosadas y crema, astromelias y snapdragons blancos en papel negro con detalles dorados, coronado con un topper de grado que dice Felicidades y cinta Feliz Día. Un ramo imponente y lleno de elegancia para celebrar el logro más importante de su vida.", price: 600000, image: "assets/catalog/39.webp" },
    { id: 40, code: "040", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Pasión Dorada", description: "Ocho rosas rojas entre ramas de solidago amarillo, pompones verdes y follaje, envueltas en papel rojo con filo dorado y rematadas con moño dorado metalizado. Vibrante y elegante, el punto justo entre un detalle sencillo y un gran ramo.", price: 139000, image: "assets/catalog/40.webp" },
    { id: 41, code: "041", category: "Combinación de Rosas", tags: ["rosas", "arreglos", "cumpleaños"], name: "Jardín Pastel", description: "Rosas rosadas y blancas con pompones fucsia y verdes, margaritas, eucalipto y gypsophila, envueltas en papel rosa con filo oro rosa y moño de raso rosado. Un ramo fresco y lleno de textura para cumpleaños, agradecimientos o un te quiero sin motivo.", price: 238000, image: "assets/catalog/41.webp" },
    { id: 42, code: "042", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Grado con Honores", description: "Ramo de grado con rosas rojas, pompones fucsia y gypsophila en papel negro con birretes y diplomas dorados, coronado por un mini birrete con diploma y moño dorado. Para felicitar su logro con un detalle elegante y fácil de entregar en la ceremonia.", price: 125000, image: "assets/catalog/42.webp" },
    { id: 43, code: "043", category: "Lirios", tags: ["lirios", "rosas", "arreglos"], name: "Lirios y Rosas de Gala", description: "Lirios blancos con rosas crema y rosadas, lisianthus, snapdragons y astromelias blancas, en papel rosa con filo dorado y cinta de corazones. Un ramo abundante y elegante que sigue abriendo durante días, ideal para aniversarios, Día de la Madre o grandes celebraciones.", price: 313000, image: "assets/catalog/43.webp" },
    { id: 44, code: "044", category: "Rosas Rojas", tags: ["rosas", "arreglos"], name: "Gala de Grado", description: "Rosas rojas y rosas negras entre nube de gypsophila y solidago, envueltas en papel rojo con filo dorado y moño negro, con un diploma enrollado encima. Un ramo de grado diferente e imponente para celebrar su logro con estilo.", price: 188000, image: "assets/catalog/44.webp" },
    { id: 45, code: "045", category: "Combinación de Rosas", tags: ["rosas", "arreglos"], name: "Pequeño Detalle", description: "Una rosa blanca y una rosa rosada con snapdragons rosados, margaritas y eucalipto, en papel rosa con tul blanco y moño de organza. El detalle más económico del catálogo, perfecto para decir gracias, felicitar o sorprender sin gastar mucho.", price: 31000, image: "assets/catalog/45.webp" },
    { id: 46, code: "046", category: "Anchetas con Peluche", tags: ["rosas", "arreglos", "cumpleaños"], name: "Osito Love", description: "Ramo de rosas rosadas con snapdragons y flores blancas, coronado por un osito crema que abraza un corazón Love y un globo de corazón rojo, en papel rosa con corazones. Tierno y romántico, ideal para cumpleaños, aniversarios o para pedir perdón.", price: 200000, image: "assets/catalog/46.webp" },
    { id: 47, code: "047", category: "Peluches", tags: ["cumpleaños"], name: "Abrazo Rosa Gigante", description: "Oso de peluche rosado gigante que abraza un cojín de corazón Love, acompañado de un globo metalizado de corazón rosado y un globo burbuja con globos rojos. Un regalo que no pasa desapercibido, para la que ama los abrazos grandes.", price: 473000, image: "assets/catalog/47.webp" },
    { id: 48, code: "048", category: "Lirios", tags: ["lirios", "arreglos"], name: "Florero de Lirios", description: "Arreglo en florero blanco con lirios blancos, snapdragons fucsia, crisantemos blancos, un botón de rosa rosada y gypsophila, con moño rojo. Llega listo para poner en la mesa, ideal para agradecer, felicitar o alegrar un espacio.", price: 188000, image: "assets/catalog/48.webp" },
    { id: 49, code: "049", category: "Cajas de Rosas con Chocolates", tags: ["rosas", "arreglos", "chocolates", "cumpleaños"], name: "Naciste para Ser Feliz", description: "Caja redonda blanca con rosas rojas y gypsophila, corazón de bombones Ferrero Rocher y aviso con el mensaje Naciste para ser feliz, rematada con moño rojo. El regalo de cumpleaños perfecto, dulce, elegante y sin necesidad de florero.", price: 188000, image: "assets/catalog/49.webp" }
];

// --- VARIABLES GLOBALES ---
let currentLandingFilter = 'priority';
// Cada landing define su categoría destacada con <script>LANDING_PRIORITY_TAG = '...'</script> antes de este archivo
let LANDING_PRIORITY_TAG = (typeof window !== 'undefined' && window.LANDING_PRIORITY_TAG) || '';

// --- FORMATEO DE PRECIO ---
function formatCOP(price) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency', currency: 'COP', minimumFractionDigits: 0
    }).format(price);
}

// --- OFERTAS CON FECHA DE VENCIMIENTO ---
// Mientras la fecha "until" no haya pasado se muestra promo.price; después vuelve solo el precio normal.
function isPromoLive(p) {
    return !!(p.promo && p.promo.until && Date.now() < new Date(p.promo.until).getTime());
}
function getCurrentPrice(p) {
    return isPromoLive(p) && p.promo.price ? p.promo.price : p.price;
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

// --- ORDENAR PRODUCTOS: primero los de la categoría de la landing, luego el resto.
// Dentro de cada grupo, cada fila lleva un producto económico, uno medio y uno alto.
function getSortedProducts(priorityTag) {
    const priority = [];
    const rest = [];
    products.forEach(p => {
        if (p.tags && p.tags.includes(priorityTag)) {
            priority.push(p);
        } else {
            rest.push(p);
        }
    });
    // Primero los de la categoría de la landing y luego el resto, cada bloque ordenado por filas económico · medio · alto
    return [...arrangeByPriceRows(priority, products), ...arrangeByPriceRows(rest, products)];
}

// --- FILTRAR PRODUCTOS ---
function getFilteredProducts(filter, priorityTag) {
    if (filter === 'priority' || filter === 'all') {
        return getSortedProducts(priorityTag);
    }
    return arrangeByPriceRows(products.filter(p =>
        (p.tags && p.tags.includes(filter)) || p.category.toLowerCase().includes(filter)
    ), products);
}

// --- CREAR TARJETA DE PRODUCTO ---
function createCard(product) {
    const price = formatCOP(getCurrentPrice(product));
    const live = isPromoLive(product);
    const div = document.createElement('div');
    div.className = 'product-card-landing';
    div.innerHTML = `
        <div class="product-img-wrap" onclick="openLB('../${product.image}', 'COD_${product.code} - ${product.name}', '${price}')">
            <img src="../${product.image}" alt="${product.name} - Flores a domicilio Medellín" loading="lazy">
        </div>
        <div class="product-body">
            <h3>${product.name}</h3>
            <p class="desc">${product.description}</p>
            <div class="product-footer-landing">
                <div class="price-block">
                    <span class="label">${live ? (product.promo.label || 'Oferta') : 'Precio'}</span>
                    ${live && product.promo.oldPrice ? `<span class="price-old">Antes ${formatCOP(product.promo.oldPrice)}</span>` : ''}
                    <span class="price">${price}</span>
                    <span class="product-code-badge">COD_${product.code}</span>
                </div>
                <a href="#" class="btn-order-landing" onclick="orderWA('COD_${product.code}', '${product.name.replace(/'/g, "\\'")}', ${getCurrentPrice(product)}, '${product.image}'); return false;">
                    🛒 Pedir
                </a>
            </div>
        </div>
    `;
    return div;
}

// --- RENDER CATÁLOGO ---
function renderCatalog(filter) {
    const grid = document.getElementById('landingProductsGrid');
    const counter = document.getElementById('landingResultsCount');
    if (!grid) return;
    grid.innerHTML = '';
    const filtered = getFilteredProducts(filter || currentLandingFilter, LANDING_PRIORITY_TAG);
    if (counter) {
        counter.innerHTML = `Mostrando <strong>${filtered.length}</strong> productos`;
    }
    filtered.forEach(p => grid.appendChild(createCard(p)));
}

// --- FILTRAR ---
function filterLanding(filter, el) {
    currentLandingFilter = filter;
    document.querySelectorAll('.filter-btn-landing').forEach(b => b.classList.remove('active'));
    if (el) el.classList.add('active');
    renderCatalog(filter);
}

// --- WHATSAPP ORDER + GOOGLE ADS CONVERSION ---
// Envía mensaje a WhatsApp con código, nombre, precio y URL absoluta de la foto
function orderWA(code, name, price, image) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            'send_to': 'AW-18193290564/6qQPCNLlpLQcEMSqnuND',
            'value': price,
            'currency': 'COP'
        });
    }
    if (typeof gtag !== 'undefined') {
        gtag('event', 'product_order', {
            'event_category': 'Catalog',
            'event_label': code,
            'value': price,
            'product_name': name
        });
    }
    const formattedPrice = formatCOP(price);
    let photoLine = '';
    if (image) {
        try {
            const photoUrl = new URL('../' + image, document.baseURI).href;
            photoLine = `\nFoto: ${photoUrl}`;
        } catch (e) {
            photoLine = `\nFoto: ${image}`;
        }
    }
    const message = `Hola, me interesa el ramo *${code} - ${name}* con un precio de ${formattedPrice}. ¿Podrían darme más información?${photoLine}`;
    window.open(`https://wa.me/573108970263?text=${encodeURIComponent(message)}`, '_blank');
}

// --- WHATSAPP GENÉRICO + CONVERSIÓN ---
function contactWA(source, customMsg) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            'send_to': 'AW-18193290564/6qQPCNLlpLQcEMSqnuND'
        });
    }
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'Contact',
            'event_label': source,
            'value': 1
        });
    }
    const msg = customMsg || `Hola, estoy interesado/a en sus arreglos florales. Me podrían dar más información?`;
    window.open(`https://wa.me/573108970263?text=${encodeURIComponent(msg)}`, '_blank');
}

// --- LIGHTBOX ---
function openLB(img, title, price) {
    const lb = document.getElementById('landingLightbox');
    if (!lb) return;
    document.getElementById('lbImg').src = img;
    document.getElementById('lbTitle').textContent = title;
    document.getElementById('lbPrice').textContent = price;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLB() {
    const lb = document.getElementById('landingLightbox');
    if (!lb) return;
    lb.classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });

// --- INIT ---
document.addEventListener('DOMContentLoaded', function() {
    renderCatalog('priority');
});
