/**
 * DEPORTKIN · Configuración del negocio
 * ------------------------------------------------------------
 * Todo lo que está vacío ("") o en null se muestra en la web como
 * "a confirmar" y los botones que dependen de ese dato quedan en
 * estado "pendiente". Al completar un valor, la web lo usa sola.
 */
export const config = {
  brand: {
    name: 'DEPORTKIN',
    tagline: 'Kinesiología · Rehabilitación · Tienda',
    // Reemplazar por el logo original (idealmente SVG o PNG con fondo transparente).
    logo: 'img/logo-provisorio.png',
    isotipo: 'img/isotipo-provisorio.png',
    logoIsProvisional: true,
  },

  contact: {
    // Formato internacional sin "+", espacios ni guiones. Ej: 5491112345678
    whatsapp: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    // URL de "Insertar mapa" de Google Maps (la que va dentro del iframe).
    mapsEmbedUrl: '',
    // Link para abrir la ubicación en Google Maps.
    mapsLink: '',
    hours: [
      // { days: 'Lunes a viernes', time: '08:00 a 20:00' },
    ],
  },

  socials: {
    instagram: '',
    facebook: '',
    tiktok: '',
    youtube: '',
  },

  /**
   * Sistema de turnos.
   * provider: null          → el formulario arma un mensaje de WhatsApp.
   * provider: 'external'    → el botón abre `url` (Calendly, Google Calendar, etc.).
   * provider: 'api'         → POST a `endpoint` (para un backend propio futuro).
   */
  booking: {
    provider: null,
    url: '',
    endpoint: '',
  },

  /**
   * Tienda.
   * checkout: null → los productos se consultan por WhatsApp (sin carrito ni pago).
   * Preparado para: 'mercadopago' | 'api' cuando haya integración real.
   */
  commerce: {
    currency: 'ARS',
    locale: 'es-AR',
    checkout: null,
  },
};
