// ===================================
// ARREGLOS DE LA SEMANA · Configuración
// Familia en Pétalos - Medellín
// Se usa en catalogo.html y en todas las landing pages (con js/promo-flyer.js).
//
// Estrategia "vaso de cine": tres tamaños del mismo ramo de rosas.
// El Mediano cuesta casi lo mismo que el Grande, así el salto al Grande
// se siente pequeño y el Pequeño queda como la opción menos rendidora por rosa.
//
// Los precios se toman del catálogo (price de cada producto en catalog-data.js
// y en landing.js). Para cambiar un precio, cámbialo allá en los dos archivos.
// Para apagar la sección y el flyer: active: false
// ===================================
const weeklyPromo = {
    active: false,
    title: "Arreglos de la Semana",
    subtitle: "Ramos de rosas rojas en tres tamaños. Entre más grande, menos te cuesta cada rosa.",
    autoCloseSeconds: 300, // el flyer se cierra solo a los 5 minutos
    tiers: [
        { id: 26, size: "Pequeño", roses: 3 },
        { id: 40, size: "Mediano", roses: 8, badge: "Recomendado" },
        { id: 27, size: "Grande", roses: 12, badge: "Mejor valor", featured: true }
    ]
};

// Fin de la semana: próximo lunes 00:00 hora Colombia (UTC-5, sin horario de verano).
// Cuando llega a cero, la siguiente llamada ya devuelve el domingo siguiente: el contador se reinicia solo.
function getWeekEnd(now) {
    const OFFSET = 5 * 3600 * 1000;
    const bogota = new Date((now || Date.now()) - OFFSET);
    const daysToMonday = 7 - ((bogota.getUTCDay() + 6) % 7); // lunes=0 ... domingo=6
    const startOfDay = Date.UTC(bogota.getUTCFullYear(), bogota.getUTCMonth(), bogota.getUTCDate());
    return startOfDay + daysToMonday * 86400000 + OFFSET;
}
