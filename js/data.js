/**
 * DEPORTKIN · Contenido editable
 * ------------------------------------------------------------
 * Los productos salen del catálogo del local. Consultorio, equipo y
 * servicios son ESPACIOS RESERVADOS: reemplazar por la información real.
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

export const categories = [
  { id: 'pies', name: 'Pies y dedos', icon: 'footprints' },
  { id: 'medias', name: 'Medias y compresión', icon: 'heartPulse' },
  { id: 'tobillo', name: 'Tobillo y botas walker', icon: 'shield' },
  { id: 'rodilla', name: 'Rodilla y pierna', icon: 'activity' },
  { id: 'columna', name: 'Fajas, columna y postura', icon: 'user' },
  { id: 'brazo', name: 'Hombro, codo y mano', icon: 'hand' },
  { id: 'movilidad', name: 'Bastones, muletas y andadores', icon: 'runner' },
  { id: 'cuidado', name: 'Cuidado y descanso', icon: 'bed' },
  { id: 'ejercicio', name: 'Vendas y rehabilitación', icon: 'dumbbell' },
];

// Productos del catálogo, en el mismo orden que el PDF (6 por página).
// [id, categoría, nombre, descripción, opciones]
//   · La foto es img/productos/<id>.webp
//   · opciones: { featured: true, specs: ['...'], sku: '...' }
//   · No se publican precios: cada producto se consulta por WhatsApp.
const catalog = [
  // Página 1
  ['separador-protector-duo-juanetes', 'pies', 'Separador y protector dúo para juanetes', 'Brinda contención en procesos de recuperación de juanetes.'],
  ['protector-juanetes-silicona', 'pies', 'Protector para juanetes de silicona', 'Alivia el dolor ocasionado por el juanete.'],
  ['funda-tejida-dedos', 'pies', 'Funda tejida para protección de dedos', 'Brinda alivio ante molestias ocasionadas por deformaciones en el pie.'],
  ['separador-dedos-taba', 'pies', 'Separador de dedos taba', 'Calma la molestia ocasionada por el juanete.'],
  ['anillo-gel-dedos', 'pies', 'Anillo de gel puro para dedos', 'Protege del dolor ocasionado por deformaciones en el pie.'],
  ['almohadilla-dedos-martillo', 'pies', 'Almohadilla para dedos martillo o en garra', 'Alivia el dolor ocasionado por deformaciones en el pie.'],
  // Página 2
  ['tubo-gel-dedos', 'pies', 'Tubo de gel puro para dedos', 'Disminuye tensiones y malestares.'],
  ['separador-dedos', 'pies', 'Separador de dedos', 'Alivia malestares ocasionados por deformaciones en el pie.'],
  ['talonera-gel-espolon', 'pies', 'Talonera de gel para espolón', 'Disminuye tensiones y malestares.'],
  ['banda-metatarsal-oliva', 'pies', 'Banda metatarsal con oliva', 'Brinda mayor comodidad en la pisada.'],
  ['protector-gel-talon', 'pies', 'Protector de gel para talón', 'Alivia molestias en el talón.'],
  ['protector-gel-tendon-aquiles', 'pies', 'Protector de gel para tendón de Aquiles', 'Brinda mayor comodidad.'],
  // Página 3
  ['medias-34-sin-puntera-8-15', 'medias', 'Medias ¾ sin puntera 8/15 mmHg', 'Mejoran la circulación sanguínea.', { specs: ['Compresión 8/15 mmHg'] }],
  ['medias-34-sin-puntera-15-20', 'medias', 'Medias ¾ sin puntera 15/20 mmHg', 'Reducen la fatiga muscular.', { specs: ['Compresión 15/20 mmHg'] }],
  ['medias-78-8-15', 'medias', 'Medias 7/8 compresión 8/15 mmHg', 'Alivian la hinchazón de las piernas.', { specs: ['Compresión 8/15 mmHg'] }],
  ['medias-78-15-20', 'medias', 'Medias 7/8 compresión 15/20 mmHg', 'Previenen várices, arañitas, trombosis venosa profunda y úlceras.', { specs: ['Compresión 15/20 mmHg'] }],
  ['medias-panty-8-15', 'medias', 'Medias panty 8/15 mmHg', 'Ideales para largos turnos de pie, viajes y recuperación deportiva.', { specs: ['Compresión 8/15 mmHg'] }],
  ['medias-panty-15-20', 'medias', 'Medias panty 15/20 mmHg', 'Evitan el estancamiento sanguíneo.', { specs: ['Compresión 15/20 mmHg'] }],
  // Página 4
  ['medias-34-hombre-8-15', 'medias', 'Medias ¾ hombre algodón 8/15 mmHg', 'Disminuyen la acumulación de líquidos en los tejidos de las piernas y tobillos.', { specs: ['Compresión 8/15 mmHg', 'Algodón'] }],
  ['medias-34-hombre-15-20', 'medias', 'Medias ¾ hombre algodón 15/20 mmHg', 'Ayudan a disminuir la fatiga muscular.', { specs: ['Compresión 15/20 mmHg', 'Algodón'] }],
  ['medias-deportivas', 'medias', 'Medias deportivas', 'Se ajustan perfectamente sin apretar.', { featured: true }],
  ['pantorrilleras', 'medias', 'Pantorrilleras', 'Ideales para sostener tus canilleras con firmeza.'],
  ['talonera-antiescaras', 'cuidado', 'Talonera antiescaras de piel de oveja', 'Previene escaras o lastimaduras en la piel.'],
  ['medias-amputados', 'medias', 'Medias para amputados', 'Protegen extremidades amputadas.'],
  // Página 5
  ['tobillera-varilla-flexible', 'tobillo', 'Tobillera con varilla flexible de neoprene', 'Contiene y limita parcialmente la articulación del tobillo.'],
  ['tobillera-tubo', 'tobillo', 'Tobillera tubo de neoprene', 'Estabiliza y contiene los movimientos del tobillo lesionado.'],
  ['tobillera-ajuste-8-neoprene', 'tobillo', 'Tobillera con ajuste en 8 de neoprene', 'Estabiliza y contiene los ligamentos laterales internos y externos.'],
  ['tobillera-ajuste-8-elastica', 'tobillo', 'Tobillera con ajuste en 8 elástica', 'Para esguinces y recuperación de lesiones o postoperatorios.'],
  ['abductor-nocturno-juanetes', 'pies', 'Abductor nocturno de juanetes', 'Evita la desviación del primer dedo del pie y previene su avance.'],
  ['bota-walker-corta', 'tobillo', 'Bota walker corta', 'Inmoviliza y brinda reposo absoluto en la zona del pie, tobillo y pantorrilla.', { featured: true }],
  // Página 6
  ['bota-walker-larga', 'tobillo', 'Bota walker larga', 'Sirve para esguinces severos, fracturas, roturas ligamentarias y tendinosas, y posquirúrgicos.'],
  ['botin-walker', 'tobillo', 'Botín walker', 'Ideal para inmovilizaciones bajas, para la sujeción del pie y antepié.'],
  ['bota-walker-pediatrica', 'tobillo', 'Bota walker pediátrica', 'Inmoviliza la región afectada en 90°. Alternativa para el yeso.'],
  ['cincha-rotuliana-doble', 'rodilla', 'Cincha rotuliana doble de neoprene', 'Contiene y limita parcialmente la movilidad de la rótula, como también el tendón rotuliano.'],
  ['cincha-rotuliana', 'rodilla', 'Cincha rotuliana de neoprene', 'Acompaña y brinda contención en todos tus movimientos, sin limitarlos.'],
  ['rodillera-elastizada-rotula-abierta', 'rodilla', 'Rodillera elastizada rótula abierta', 'Contiene los movimientos de flexo-extensión de la articulación de la rodilla.'],
  // Página 7
  ['rodillera-rotula-abierta-neoprene', 'rodilla', 'Rodillera con rótula abierta de neoprene', 'Sirve para inestabilidades leves de la articulación de la rodilla.'],
  ['rodillera-neoprene-ajuste', 'rodilla', 'Rodillera de neoprene con ajuste', 'Ofrece contención a los músculos, articulaciones y ligamentos de la rodilla.'],
  ['rodillera-varillas-laterales', 'rodilla', 'Rodillera con varillas laterales flexibles', 'La inclusión de dos varillas laterales asiste a los movimientos de flexo-extensión.'],
  ['rodillera-elastica-compresion', 'rodilla', 'Rodillera elástica de compresión', 'Sirve para inestabilidad articular, esguinces leves y subluxaciones.'],
  ['rodillera-elastica-liviana', 'rodilla', 'Rodillera elástica liviana deportiva', 'Protege las estructuras anatómicas de la rodilla.'],
  ['rodillera-articulacion-policentrica', 'rodilla', 'Rodillera con articulación policéntrica de neoprene', 'Ofrece la posibilidad de posicionar gradualmente el rango articular.', { featured: true }],
  // Página 8
  ['rodillera-tubular-anatomica', 'rodilla', 'Rodillera tubular de neoprene anatómica', 'El material elástico de mayor densidad ofrece una compresión óptima.'],
  ['muslera-elastica', 'rodilla', 'Muslera elástica ajustable', 'Estabiliza la región del muslo, cuádriceps e isquiotibial.'],
  ['inmovilizador-pierna-largo', 'rodilla', 'Inmovilizador de pierna y rodilla largo', 'Inmoviliza la totalidad de los movimientos de la articulación de la rodilla.'],
  ['inmovilizador-pierna-mediano', 'rodilla', 'Inmovilizador de pierna y rodilla mediano', 'Para patologías que requieran recuperar la extensión de la rodilla.'],
  ['inmovilizador-pierna-corto', 'rodilla', 'Inmovilizador de pierna y rodilla corto', 'Limita los movimientos articulares de la pierna y rodilla.'],
  ['inmovilizador-pierna-pediatrico', 'rodilla', 'Inmovilizador de pierna y rodilla pediátrico', 'Adaptable a ambas piernas.'],
  // Página 9
  ['soporte-cadera-protesis', 'columna', 'Soporte de cadera antideslizante para prótesis ortopédicas', 'Alivia las tensiones provocadas por la sujeción de la prótesis ortopédica.'],
  ['calza-deportiva-neoprene', 'columna', 'Calza deportiva de neoprene', 'Previene lesiones, estiliza y contribuye en tratamientos de reducción de peso.'],
  ['trusa-sin-pierna', 'columna', 'Trusa sin pierna', 'Funciona de asistencia, previene y brinda soporte para la zona abdominal y lumbar.'],
  ['faja-sosten-maternal', 'columna', 'Faja sostén maternal', 'Contiene y postura los músculos de la cincha abdominal inferior y del raquis lumbar.'],
  ['suspensor-anatomico-inguinal', 'columna', 'Suspensor anatómico inguinal', 'Ideal para contención de hernias inguinales, preoperatorios, flacidez y sostén abdominal.'],
  ['suspensor-anatomico', 'columna', 'Suspensor anatómico', 'Para recuperación de desgarro, inflamación, hernias inguinales, postoperatorios y malestares musculares.'],
  // Página 10
  ['espaldera-alta-faja', 'columna', 'Espaldera alta con faja', 'Postura y corrige las desalineaciones del raquis dorso lumbar.'],
  ['corset-dorso-lumbar', 'columna', 'Corset dorso lumbar', 'Alivia sobrecargas y distensiones del cuerpo.'],
  ['faja-trabajo-liviana', 'columna', 'Faja de trabajo liviana', 'Ideal para trabajos de carga y descarga, protege la zona lumbar y abdominal.'],
  ['faja-neoprene-deportiva', 'columna', 'Faja de neoprene deportiva', 'Contiene y postura la musculatura de tronco a nivel dorsolumbar.'],
  ['faja-lumbar-ballenada', 'columna', 'Faja lumbar ballenada', 'Logra mantener una postura equilibrada mientras realizamos nuestras actividades diarias.'],
  ['faja-lumbar-ballenada-hombre', 'columna', 'Faja lumbar ballenada con ajuste hombre', 'Estabiliza, alivia sobrecargas y distensiones del cuerpo.'],
  // Página 11
  ['faja-ballenada-mujer', 'columna', 'Faja ballenada con ajuste mujer', 'Funciona de asistencia, ayuda, previene y brinda soporte a la zona lumbar-abdominal.'],
  ['faja-elastica-tubo-24-28', 'columna', 'Faja elástica tubo 24 cm y 28 cm', 'Brinda contención en todos los movimientos sin limitarlos.', { specs: ['Medidas: 24 cm y 28 cm'] }],
  ['faja-elastica-tubo-33', 'columna', 'Faja elástica tubo 33 cm', 'Estabiliza, alivia sobrecargas y distensiones del cuerpo.', { specs: ['Medida: 33 cm'] }],
  ['faja-elastica-regulable-33', 'columna', 'Faja elástica regulable 33 cm', 'Estabiliza, alivia sobrecargas y distensiones del cuerpo.', { specs: ['Medida: 33 cm'] }],
  ['faja-elastica-regulable-24-28', 'columna', 'Faja elástica regulable 24 cm y 28 cm', 'Contención de los músculos de la pared anterolateral de tronco.', { specs: ['Medidas: 24 cm y 28 cm'] }],
  ['espaldera-elastica', 'columna', 'Espaldera elástica', 'Logra mantener los hombros erguidos y una postura equilibrada.'],
  // Página 12
  ['soporte-clavicula', 'columna', 'Soporte de clavícula', 'Para la recuperación de lesiones en la clavícula y postoperatorios.'],
  ['chaleco-corrector-postural', 'columna', 'Chaleco corrector postural', 'Mejora la postura de hombros y cintura escapular.', { featured: true }],
  ['soporte-hombros-clavicula', 'columna', 'Soporte de hombros y clavícula de neoprene', 'Para la recuperación de lesiones en la clavícula y postoperatorios.'],
  ['arnes-silla-ruedas', 'movilidad', 'Arnés para silla de ruedas', 'Brinda contención a personas que deban permanecer sentadas de forma segura.'],
  ['cabestrillo-hombro-brazo', 'brazo', 'Cabestrillo de hombro y brazo', 'Inmoviliza parcialmente y postura las estructuras anatómicas del miembro superior.'],
  ['cabestrillo-velpeau', 'brazo', 'Cabestrillo tipo Velpeau', 'Asiste, brinda contención, soporte e inmoviliza la zona a recuperar.'],
  // Página 13
  ['cabestrillo-inmovilizador-brazo', 'brazo', 'Cabestrillo inmovilizador de brazo adulto', 'Inmoviliza parcialmente el rango articular de codo.'],
  ['codera-elastica', 'brazo', 'Codera elástica', 'Sirve para patologías que requieran limitar y contener la movilidad del codo.'],
  ['codera-codo-tenista', 'brazo', 'Codera codo de tenista tipo tubo', 'Ideal para recuperación de esguinces, distensiones, desgarros e inflamaciones.'],
  ['codera-deportiva-regulable', 'brazo', 'Codera deportiva regulable de neoprene', 'Acompaña y brinda contención a los movimientos, sin limitarlos.'],
  ['codera-porta-gel', 'brazo', 'Codera porta gel frío-calor', 'Brinda termoterapia superficial a las áreas afectadas de la articulación del codo.'],
  ['cincha-codo-tenista', 'brazo', 'Cincha deportiva para codo de tenista', 'Contiene y estabiliza las inserciones musculotendinosas de la articulación de codo.'],
  // Página 14
  ['codera-corta-ajustable', 'brazo', 'Codera de neoprene corta ajustable', 'Ideal para realizar deporte y continuar con las actividades diarias.'],
  ['munequera-tubo', 'brazo', 'Muñequera tubo de neoprene', 'Alivio en patologías como artrosis, artritis y síndrome del túnel carpiano.'],
  ['munequera-velcro', 'brazo', 'Muñequera con cierre de velcro', 'Brinda la posibilidad de regulación de la compresión deseada.'],
  ['munequera-boomerang-dedo-libre', 'brazo', 'Muñequera boomerang dedo libre de neoprene', 'Previene lesiones en prácticas deportivas.'],
  ['munequera-inmovilizador-pulgar', 'brazo', 'Muñequera de neoprene con inmovilizador de dedo pulgar', 'Estabiliza y contiene la articulación de la muñeca y las articulaciones del pulgar.'],
  ['munequera-boomerang', 'brazo', 'Muñequera boomerang de neoprene', 'Sirve para patologías que requieran limitación parcial de la movilidad de la muñeca y pulgar.'],
  // Página 15
  ['ferula-muneca-neoprene', 'brazo', 'Férula inmovilizadora de muñeca de neoprene', 'Inmoviliza la articulación de la muñeca impidiendo la flexo-extensión en forma reforzada.'],
  ['ferula-muneca-larga', 'brazo', 'Férula inmovilizadora de muñeca larga', 'Sirve para períodos de rehabilitación, luego del yeso.'],
  ['inmovilizador-muneca-pulgar', 'brazo', 'Inmovilizador de muñeca y dedo pulgar', 'Inmoviliza las articulaciones de la muñeca y dedo pulgar.'],
  ['ferula-dedos', 'brazo', 'Férula inmovilizadora de dedos', 'Inmoviliza el dedo índice, medio y anular o de a pares.'],
  ['ferula-pulgar', 'brazo', 'Férula inmovilizadora de pulgar', 'Inmoviliza la totalidad de las articulaciones del dedo pulgar.'],
  ['inmovilizador-dedo-universal', 'brazo', 'Inmovilizador de dedo universal', 'Ayuda a superar una lesión.'],
  // Página 16
  ['ferula-rizartrosis', 'brazo', 'Férula para rizartrosis de pulgar', 'Alinea, postura y limita la articulación metacarpofalángica de pulgar.'],
  ['hombrera-neoprene', 'brazo', 'Hombrera de neoprene', 'Funciona de asistencia, ayuda, previene y brinda contención.'],
  ['collar-cervical-schanz', 'columna', 'Collar cervical blando Schanz', 'Limita la movilidad de la musculatura cervical de cabeza y cuello.'],
  ['collar-cervical-filadelfia', 'columna', 'Collar cervical Filadelfia', 'Sirve para traumatismos que precisen inmovilización cervical.'],
  ['zalea-goma', 'cuidado', 'Zalea de goma con tiras', 'Brinda bienestar al prevenir escaras o lastimaduras en la piel y comodidad de apoyo.'],
  ['protector-colchon-1-plaza', 'cuidado', 'Protector de colchón 1 plaza', 'Ideal para proteger el colchón de secreciones y extender su vida útil.'],
  // Página 17
  ['protector-colchon-2-plazas', 'cuidado', 'Protector de colchón 2 plazas', 'Es de PVC, resistente e impermeable, y posee un ajuste elástico.'],
  ['bombacha-adultos-pvc', 'cuidado', 'Bombacha para adultos de PVC', 'Es resistente e impermeable, elástica e higiénica.'],
  ['andador-paso-a-paso', 'movilidad', 'Andador plegable paso a paso', 'Evita y previene caídas, alivia el dolor en miembros inferiores.'],
  ['andador-ruedas-asiento', 'movilidad', 'Andador con ruedas delanteras, asiento y bolso', 'Facilita la movilidad de la persona, con un apoyo estable, seguro y firme.', { featured: true }],
  ['andador-tijera', 'movilidad', 'Andador plegable tipo tijera', 'Para patologías en las que se requiera disminuir la descarga del peso en ambos miembros inferiores.'],
  ['baston-cuadruple', 'movilidad', 'Bastón cuádruple', 'Asistencia durante la marcha.'],
  // Página 18
  ['baston-tripode', 'movilidad', 'Bastón trípode', 'Brinda estabilidad y firmeza en los pasos.'],
  ['baston-mango-t', 'movilidad', 'Bastón mango en T de aluminio', 'Favorece el equilibrio al aumentar la sensación de estabilidad.'],
  ['baston-canadiense', 'movilidad', 'Bastón canadiense', 'Facilita la movilidad de la persona, brindando estabilidad y firmeza.'],
  ['muletas-aluminio', 'movilidad', 'Muletas de aluminio', 'Alivia la descarga de peso en miembros inferiores.'],
  ['silla-eleva-inodoro', 'cuidado', 'Silla eleva inodoro con respaldo', 'Ayuda a brindar mayor bienestar al facilitar la higiene y comodidad de la persona.'],
  ['eleva-inodoro-acolchado', 'cuidado', 'Eleva inodoro acolchado', 'Suplemento elaborado en eje de aluminio y tornillos de seguridad con conjunto de fijación reforzado.'],
  // Página 19
  ['chata-plastica', 'cuidado', 'Chata plástica', 'Asiste a las necesidades sanitarias en períodos de reposo prolongado.'],
  ['orinal-portatil', 'cuidado', 'Orinal portátil femenino y masculino', 'Orinal de polietileno de alta densidad con tapa de adaptación femenino o masculino.'],
  ['regaton-muleta', 'movilidad', 'Repuesto regatón para muleta', 'Repuesto para base de muletas.'],
  ['empunadura-muleta', 'movilidad', 'Repuesto de empuñadura para muleta', 'Repuesto de la parte superior de la muleta que el usuario agarra para sostenerla y manejarla.'],
  ['regaton-andador', 'movilidad', 'Repuesto regatón andador', 'Repuesto para base de andadores.'],
  ['regatones-bastones', 'movilidad', 'Regatones para bastones', 'Diseñado para adaptarse a varios tipos de bastones.'],
  // Página 20
  ['axilera-muletas', 'movilidad', 'Repuesto axilera para muletas', 'Diseñado para brindar máximo confort, durabilidad y seguridad.'],
  ['empunadura-andador', 'movilidad', 'Repuesto empuñadura andador nacional', 'Empuñadura ergonómica antideslizante para un mejor agarre.'],
  ['almohadon-redondo-antiescaras', 'cuidado', 'Almohadón redondo antiescaras con funda', 'Previene escaras o lastimaduras en la piel y brinda comodidad de apoyo.'],
  ['almohadon-talon-codo', 'cuidado', 'Almohadón pequeño para talón y codo antiescaras', 'Previene la formación de lastimaduras en la piel o escaras.'],
  ['almohadon-piernas-relax', 'cuidado', 'Almohadón para piernas relax', 'El diseño logra una postura adecuada, relaja la zona de la cadera y lumbar.'],
  ['almohadon-viscoelastico', 'cuidado', 'Almohadón de espuma cuadrado viscoelástico', 'Promueve la alineación del cuerpo y logra descargar tensiones.'],
  // Página 21
  ['ganchos-vendas', 'ejercicio', 'Ganchos para vendas elásticas', 'Sirven para lograr un mejor agarre de vendas elásticas.'],
  ['vendas-elasticas-livianas', 'ejercicio', 'Vendas elásticas livianas', 'Ejerce compresión controlada y progresiva sobre las estructuras anatómicas a tratar.', { specs: ['Medidas: 7 cm, 10 cm y 15 cm'] }],
  ['vendas-deportivas', 'ejercicio', 'Vendas deportivas', 'Favorece el retorno venoso y linfático.', { specs: ['Medidas: 5 cm, 7 cm y 10 cm'] }],
  ['venda-estribar', 'ejercicio', 'Venda para estribar nacional', 'Proporciona resistencia a la tensión y brinda estabilidad.'],
  ['vendas-autoadherentes', 'ejercicio', 'Vendas autoadherentes', 'Ideal para contención de articulaciones y tendones.', { specs: ['Medidas: 5 cm, 7 cm y 10 cm'] }],
  ['rodillo-stick', 'ejercicio', 'Rodillo stick masajeador', 'Ayuda a aliviar contracturas, en la prevención y recuperación de lesiones musculares.'],
  // Página 22
  ['pelotas-ovaladas', 'ejercicio', 'Pelotas de estimulación ovaladas', 'Su forma ovalada permite un contacto más preciso y cómodo sobre distintas partes del cuerpo.'],
  ['pelotas-redondas', 'ejercicio', 'Pelotas de estimulación redondas', 'Sirve para la rehabilitación de distintas partes del cuerpo.'],
  ['pelotas-pinches', 'ejercicio', 'Pelotas de estimulación con pinches', 'Masajea las tensiones musculares y ayuda a la función circulatoria.'],
  ['pelota-esferodinamia-55', 'ejercicio', 'Pelota de esferodinamia de 55 cm', 'Ayuda al fortalecimiento de la masa muscular y elongación del cuerpo.', { specs: ['Medida: 55 cm'] }],
  ['pelota-esferodinamia-65', 'ejercicio', 'Pelota de esferodinamia de 65 cm', 'Brinda mayor resistencia a todos tus ejercicios abdominales, de brazos, piernas y glúteos.', { specs: ['Medida: 65 cm'] }],
  ['pelota-esferodinamia-75', 'ejercicio', 'Pelota de esferodinamia de 75 cm', 'Ideal para clases de pilates, yoga, ejercicios pre y posparto, funcional y gym.', { specs: ['Medida: 75 cm'], featured: true }],
];

export const products = catalog.map(([id, category, name, summary, opts = {}]) => ({
  id,
  sku: '',
  name,
  category,
  summary,
  description: summary,
  specs: [],
  images: [`img/productos/${id}.webp`],
  featured: false,
  stock: null, // reservado para gestión de inventario
  ...opts,
}));

/* ---------- Hero ---------- */

// Accesos rápidos al pie del hero (tomados del mockup aprobado). `icon` es un ícono
// de js/icons.js, o 'isotipo' para usar el isotipo de la marca.
export const heroHighlights = [
  { label: 'Rehabilitación deportiva', icon: 'runner', href: '#servicios' },
  { label: 'Terapia manual', icon: 'dumbbell', href: '#servicios' },
  { label: 'Fisioterapia avanzada', icon: 'isotipo', href: '#servicios' },
  { label: 'Recuperación funcional', icon: 'heartPulse', href: '#servicios' },
];
