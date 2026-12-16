/**
 * DEPORTKIN · Contenido editable
 * ------------------------------------------------------------
 * Estos datos son ESPACIOS RESERVADOS: no hay tratamientos,
 * profesionales, productos ni precios inventados.
 * Reemplazá cada bloque por la información real.
 *
 * Imágenes: dejá la ruta en `image` / `images` (ej: 'img/servicios/rehab.webp').
 * Mientras esté vacío, la web muestra un marco indicando qué foto falta.
 *
 * Cuando exista una base de datos / panel de administración, este archivo
 * se reemplaza por una llamada a la API con la misma forma de objetos.
 */

/* ---------- Consultorio ---------- */

export const about = {
  title: 'Un espacio pensado para que vuelvas a moverte mejor.',
  intro:
    'En DEPORTKIN trabajamos para acompañarte en cada etapa de tu recuperación, ayudándote a alcanzar tu mejor versión.',
  // Texto institucional a completar con la historia real del consultorio.
  body: 'Espacio para la presentación institucional de DEPORTKIN: historia, trayectoria y qué lo diferencia. Este texto se reemplaza por el contenido real.',
  pillars: [
    {
      key: 'Filosofía',
      title: 'Filosofía de trabajo',
      text: 'Espacio para describir la filosofía del consultorio. Contenido a completar.',
    },
    {
      key: 'Enfoque',
      title: 'Enfoque profesional',
      text: 'Espacio para describir el enfoque y la metodología de atención. Contenido a completar.',
    },
    {
      key: 'Acompañamiento',
      title: 'Acompañamiento',
      text: 'Espacio para explicar cómo se acompaña a cada paciente durante el proceso. Contenido a completar.',
    },
  ],
};

export const gallery = [
  { label: 'Fachada / ingreso', image: '' },
  { label: 'Sala de tratamiento', image: '' },
  { label: 'Área de ejercicio', image: '' },
  { label: 'Tienda / exhibición', image: '' },
];

export const team = [
  { name: 'Nombre del profesional', role: 'Especialidad a completar', license: 'Matrícula a completar', photo: '' },
  { name: 'Nombre del profesional', role: 'Especialidad a completar', license: 'Matrícula a completar', photo: '' },
  { name: 'Nombre del profesional', role: 'Especialidad a completar', license: 'Matrícula a completar', photo: '' },
];

/* ---------- Servicios ---------- */

const serviceSlot = (n) => ({
  id: `servicio-${n}`,
  name: `Servicio ${String(n).padStart(2, '0')}`,
  summary: 'Resumen breve del servicio, a completar.',
  description:
    'Descripción del servicio a completar con la información real del consultorio: en qué consiste, cómo se trabaja y qué objetivos tiene.',
  details: [
    { label: 'Duración', value: 'A confirmar' },
    { label: 'Modalidad', value: 'A confirmar' },
    { label: 'Indicado para', value: 'A confirmar' },
  ],
  image: '',
  placeholder: true,
});

export const services = [1, 2, 3, 4, 5, 6].map(serviceSlot);

/* ---------- Tienda ---------- */

// Categorías propuestas: se pueden renombrar, quitar o sumar.
export const categories = [
  { id: 'rehabilitacion', name: 'Rehabilitación', icon: 'activity' },
  { id: 'kinesiologia', name: 'Kinesiología', icon: 'heartPulse' },
  { id: 'accesorios', name: 'Accesorios deportivos', icon: 'tag' },
  { id: 'recuperacion', name: 'Recuperación muscular', icon: 'sparkle' },
  { id: 'equipamiento', name: 'Equipamiento', icon: 'dumbbell' },
];

const productSlot = (n, category, featured = false) => ({
  id: `producto-${String(n).padStart(2, '0')}`,
  sku: '',
  name: `Producto de ejemplo ${String(n).padStart(2, '0')}`,
  category,
  summary: 'Descripción corta del producto, a completar.',
  description:
    'Descripción completa del producto a completar con la información real: características, usos recomendados, materiales y medidas.',
  specs: ['Característica a completar', 'Característica a completar', 'Característica a completar'],
  price: null, // número (ej: 15990) o null para "Precio a confirmar"
  images: [], // ['img/productos/xxx-1.webp', ...]
  featured,
  stock: null, // reservado para gestión de inventario
  placeholder: true,
});

export const products = [
  productSlot(1, 'recuperacion', true),
  productSlot(2, 'rehabilitacion'),
  productSlot(3, 'kinesiologia'),
  productSlot(4, 'equipamiento', true),
  productSlot(5, 'accesorios'),
  productSlot(6, 'recuperacion'),
  productSlot(7, 'rehabilitacion', true),
  productSlot(8, 'kinesiologia'),
  productSlot(9, 'accesorios'),
  productSlot(10, 'equipamiento'),
];

/* ---------- Hero ---------- */

// Accesos rápidos al pie del hero (tomados del mockup aprobado). `icon` es un ícono
// de js/icons.js, o 'isotipo' para usar el isotipo de la marca.
export const heroHighlights = [
  { label: 'Rehabilitación deportiva', icon: 'runner', href: '#servicios' },
  { label: 'Terapia manual', icon: 'dumbbell', href: '#servicios' },
  { label: 'Fisioterapia avanzada', icon: 'isotipo', href: '#servicios' },
  { label: 'Recuperación funcional', icon: 'heartPulse', href: '#servicios' },
];
