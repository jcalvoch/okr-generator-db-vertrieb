export const defaultPreviewTitle = "Objetivo de Innovación Centrada con el Cliente";
export const defaultObjective = "Integrar la co-creación con clientes como práctica estándar en todo el ciclo de vida de desarrollo de producto para el valor entregado";
export const defaultPeriod = "2025 | Enero - Diciembre";
export const defaultKR1 = {
  description: "Identificar y validar al menos 20 puntos de dolor que se traduzcan en requisitos de producto",
  actual: 14,
  meta: 20,
  inicio: 5,
};
export const defaultKR2 = {
  description: "Co-diseñar y probar prototipos con al menos 5 clientes por trimestre",
  actual: 4,
  meta: 5,
  inicio: 0,
};
export const defaultKR3 = {
  description: "Publicar al menos 2 casos de éxito de co-creación con clientes",
  actual: 1,
  meta: 2,
  inicio: 0,
};
export const PIVOTE_NAMES = [
  "Alineamiento Estratégico",
  "Cultura y Liderazgo Digital",
  "Innovación Centrada en el Cliente",
  "Agilidad",
  "Acceso y Uso de Datos",
  "Ecosistemas Colaborativos",
];
export const defaultKPIs = [
  { title: "Porcentaje de nuevas iniciativas que incluyen involucramiento del cliente", value: "60%", trend: "↑ +5% vs mes anterior" },
  { title: "Tiempo promedio desde insight → requisito documentado", value: "35 días", trend: "↑ +12% vs mes anterior" },
  { title: "Net Promoter Score (NPS) en productos nuevos", value: "6.5/8", trend: "↑ +0.3 vs mes anterior" },
];
export const defaultReasoning = `KR1: Durante la co-creación con el cliente es de vital importancia conocer cuáles son las partes en los procesos u operaciones de nuestros clientes donde podríamos aliviar esos problemas a través de productos. Estos puntos de dolor identificados tienen que ser accionables y relevantes para las capacidades de Huawei, por lo que es importante especificar que estos tienen que llevar a la creación de un requisito de producto.

KR2: Para una verdadera co-creación, el cliente no solamente requiere establecer puntos de dolor, sino que el cliente también necesita confirmar que el método para aliviar estos a través de un producto vaya a ser efectivo por lo que se mide la capacidad de obtener retroalimentación del cliente durante la fase de diseño y luego al momento de lanzar un prototipo.`;

export function getDefaultPreviewData() {
  return {
    previewPageTitle: defaultPreviewTitle,
    objective: defaultObjective,
    period: defaultPeriod,
    kr1: defaultKR1,
    kr2: defaultKR2,
    kr3: defaultKR3,
    kpis: defaultKPIs,
    reasoning: defaultReasoning,
  };
}

const defaultPeriodRAPS = "2025 | Enero - Diciembre";

const RAPS_PIVOTES = [
  {
    previewPageTitle: PIVOTE_NAMES[0],
    objective: "Alinear la estrategia digital de RAPS con el segmento DeliCo y la oferta myRAzept para priorizar objetivos de negocio y la coordinación TI–marketing–ventas",
    period: defaultPeriodRAPS,
    kr1: {
      description: "Aumentar el porcentaje de carniceros DeliCo que usan al menos una función de myRAzept del 8% al 15% para diciembre 2025",
      actual: 10,
      meta: 15,
      inicio: 8,
    },
    kr2: {
      description: "Reducir el tiempo promedio desde el lanzamiento de una función hasta su adopción por 100 clientes de 12 semanas a 8 semanas para fin de año",
      actual: 9,
      meta: 8,
      inicio: 12,
    },
    kr3: {
      description: "Alcanzar que el 100% de las recetas DeliCo en ERP tengan etiquetado automático disponible en myRAzept para diciembre 2025",
      actual: 85,
      meta: 100,
      inicio: 60,
    },
    kpis: [
      { title: "Porcentaje de carniceros DeliCo con al menos una función de myRAzept en uso", value: "10%", trend: "↑ +2% vs trimestre anterior" },
      { title: "Satisfacción (NPS) de clientes con la alineación oferta–necesidades", value: "6.8/10", trend: "↑ +0.4 vs mes anterior" },
      { title: "Cobertura de recetas con etiquetado automático disponible", value: "85%", trend: "↑ +5% vs mes anterior" },
    ],
    reasoning: "El alineamiento entre la estrategia digital de RAPS, el segmento DeliCo y la oferta myRAzept permite priorizar funciones (etiquetado, recetas, pedidos) y coordinar TI, marketing y ventas. Los KRs miden adopción (leading), tiempo hasta valor (outcome) y cobertura de valor (cumplimiento normativo).",
  },
  {
    previewPageTitle: PIVOTE_NAMES[1],
    objective: "Impulsar la adopción interna y el liderazgo digital en RAPS: apoyo del CEO, formación de ventas y servicio al cliente, rol de especialista digital y colaboración entre departamentos",
    period: defaultPeriodRAPS,
    kr1: {
      description: "Alcanzar que el 100% de la fuerza de ventas haya completado la capacitación en myRAzept para diciembre 2025",
      actual: 85,
      meta: 100,
      inicio: 30,
    },
    kr2: {
      description: "Aumentar el NPS interno sobre iniciativas digitales de 5.5 a 7.0 para diciembre 2025",
      actual: 6.2,
      meta: 7,
      inicio: 5.5,
    },
    kr3: {
      description: "Reducir el tiempo desde solicitud de soporte digital hasta primera respuesta a 4 horas para fin de año",
      actual: 5,
      meta: 4,
      inicio: 24,
    },
    kpis: [
      { title: "Porcentaje de fuerza de ventas capacitada en myRAzept", value: "85%", trend: "↑ +10% vs trimestre anterior" },
      { title: "NPS interno sobre iniciativas digitales", value: "6.2/10", trend: "↑ +0.5 vs mes anterior" },
      { title: "Tiempo promedio hasta primera respuesta (soporte digital)", value: "5 h", trend: "↓ -2 h vs mes anterior" },
    ],
    reasoning: "La cultura y el liderazgo digital en RAPS se reflejan en el apoyo explícito del CEO, la formación de ventas y servicio al cliente para promover myRAzept, el rol de asesor especialista digital y la colaboración entre TI, marketing y otros departamentos. Los KRs miden cobertura de formación (leading), clima interno (outcome) y calidad de soporte (outcome).",
  },
  {
    previewPageTitle: PIVOTE_NAMES[2],
    objective: "Ampliar la propuesta de valor para carniceros con myRAzept (etiquetado, recetas, pedidos) y diferenciar a RAPS frente a competidores en el comercio de carnicería",
    period: defaultPeriodRAPS,
    kr1: {
      description: "Aumentar los usuarios activos mensuales de myRAzept de 400 a 1.150 para diciembre 2025",
      actual: 820,
      meta: 1150,
      inicio: 400,
    },
    kr2: {
      description: "Aumentar el NPS de carniceros usuarios de la app de 6.0 a 7.5 para fin de año",
      actual: 6.8,
      meta: 7.5,
      inicio: 6,
    },
    kr3: {
      description: "Aumentar el porcentaje de pedidos DeliCo realizados por myRAzept del 0% al 15% para diciembre 2025",
      actual: 9,
      meta: 15,
      inicio: 0,
    },
    kpis: [
      { title: "Usuarios activos mensuales en myRAzept", value: "820", trend: "↑ +120 vs mes anterior" },
      { title: "Net Promoter Score (NPS) de carniceros usuarios de la app", value: "6.8/10", trend: "↑ +0.3 vs trimestre anterior" },
      { title: "Porcentaje de pedidos DeliCo realizados por myRAzept", value: "9%", trend: "↑ +2% vs mes anterior" },
    ],
    reasoning: "La innovación centrada en el cliente se traduce en valor concreto para carniceros: etiquetado normativo, gestión de recetas y pedidos digitales. Los KRs reflejan adopción (usuarios activos, dato del caso), satisfacción (NPS) y uso del canal digital (leading frente a ingresos). RAPS se posiciona como proveedor de soluciones digitales en una industria tradicionalmente no digital.",
  },
];

const defaultPeriodDB = "2025 | Enero - Diciembre";

const DB_VERTRIEB_PIVOTES = [
  {
    previewPageTitle: PIVOTE_NAMES[0],
    objective: "Alinear la estrategia digital con la experiencia omni-channel: una única función TI, priorización conjunta y gestión de la experiencia del cliente en todos los canales de venta",
    period: defaultPeriodDB,
    kr1: {
      description: "Pasar de 40% a 100% de iniciativas canal-spanning con priorización acordada en la unidad omni-channel, de modo que ninguna iniciativa cross-canal quede sin alineación para diciembre 2025",
      actual: 75,
      meta: 100,
      inicio: 40,
    },
    kr2: {
      description: "Reducir el tiempo desde requisito de negocio hasta asignación a un equipo TI de 6 semanas a 3 semanas para fin de año",
      actual: 4,
      meta: 3,
      inicio: 6,
    },
    kr3: {
      description: "Lograr que la estrategia de digitalización corporativa incorpore explícitamente 3 temas core TI (arquitectura, portfolio, sistemas legacy) con criterios de decisión acordados para diciembre 2025",
      actual: 2,
      meta: 3,
      inicio: 0,
    },
    kpis: [
      { title: "Porcentaje de iniciativas con priorización omni-channel acordada", value: "75%", trend: "↑ +15% vs trimestre anterior" },
      { title: "Tiempo promedio requisito → asignación TI", value: "4 sem", trend: "↓ -2 sem vs mes anterior" },
      { title: "Temas TI integrados en estrategia de digitalización", value: "2/3", trend: "↑ en progreso" },
    ],
    reasoning: "DB Vertrieb reintegró TI online y tradicional en una sola división digital para permitir una estrategia omni-channel. La alineación estratégica requiere una única función TI, gestión omni-channel y que la estrategia TI forme parte de la estrategia de digitalización. Por eso el KR1 asegura que todas las iniciativas que cruzan canales tengan una priorización acordada en un solo lugar, evitando que cada canal tire por su lado. El KR2 reduce el tiempo desde que negocio pide algo hasta que TI asume el compromiso: así se evitan cuellos de botella y se gana agilidad. El KR3 hace que temas TI clave (arquitectura, portfolio, sistemas legacy) estén explícitos en la estrategia de digitalización con criterios de decisión, para que el comité y el negocio los prioricen junto con el resto y no queden en un cajón aparte.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[1],
    objective: "Que la división digital lidere la transformación con cohesión de equipos, liderazgo visible y gobierno que decide y ejecuta",
    period: defaultPeriodDB,
    kr1: {
      description: "Lograr una base común en la división: pasar de 45% a 100% de empleados con formación obligatoria en métodos ágiles y colaboración completada para diciembre 2025",
      actual: 82,
      meta: 100,
      inicio: 45,
    },
    kr2: {
      description: "Aumentar el NPS interno sobre la transformación digital de 5.8 a 7.0 para fin de año",
      actual: 6.3,
      meta: 7,
      inicio: 5.8,
    },
    kr3: {
      description: "Reducir la incertidumbre sobre la transformación: que el governance board haya cerrado al menos 4 temas críticos con decisiones documentadas y medidas de seguimiento para diciembre 2025",
      actual: 2,
      meta: 4,
      inicio: 0,
    },
    kpis: [
      { title: "Porcentaje de empleados con formación obligatoria completada", value: "82%", trend: "↑ +12% vs trimestre anterior" },
      { title: "Participación en camps de cohesión (empleados que asistieron al menos a uno)", value: "68%", trend: "↑ +8% vs trimestre anterior" },
      { title: "Temas cerrados por governance board con decisiones documentadas", value: "2", trend: "↑ en curso" },
    ],
    reasoning: "El objetivo define qué éxito significa (cohesión, liderazgo visible, gobierno efectivo). DB Vertrieb usa formación obligatoria, conductor de transformación y governance board como medios. Por eso el KR1 busca que toda la división tenga la misma base: que el 100% complete la formación en ágil y colaboración, para que nadie quede fuera del lenguaje común. El KR2 refleja si la gente realmente se sube al cambio: un NPS interno que sube de 5.8 a 7.0 indica más compromiso y menos resistencia. El KR3 asegura que el governance board no solo se reúna, sino que cierre temas: al menos 4 temas críticos con decisiones documentadas y seguimiento, para que la incertidumbre baje y la gente sepa qué se decidió y qué viene.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[2],
    objective: "Impulsar la innovación centrada en el cliente mediante los innovation labs, design thinking y prototipado con negocio para una experiencia de cliente excelente en todos los canales",
    period: defaultPeriodDB,
    kr1: {
      description: "Lograr que los innovation labs hayan generado con unidades de negocio tradicionales al menos 12 ideas o prototipos en cartera (validados para siguiente fase) para diciembre 2025",
      actual: 7,
      meta: 12,
      inicio: 0,
    },
    kr2: {
      description: "Aumentar el porcentaje de prototipos aceptados por negocio que pasan a prueba de viabilidad TI de 50% a 80% para fin de año",
      actual: 65,
      meta: 80,
      inicio: 50,
    },
    kr3: {
      description: "Aumentar el NPS de experiencia de cliente omni-channel de 5.5 a 7.0 para diciembre 2025",
      actual: 6.4,
      meta: 7,
      inicio: 5.5,
    },
    kpis: [
      { title: "Ideas o prototipos en cartera generados con unidades tradicionales", value: "7", trend: "↑ +2 vs trimestre anterior" },
      { title: "Prototipos aceptados que pasan a viabilidad TI", value: "65%", trend: "↑ +8% vs mes anterior" },
      { title: "NPS experiencia omni-channel", value: "6.4/10", trend: "↑ +0.3 vs mes anterior" },
    ],
    reasoning: "DB Vertrieb instaló innovation labs como competencia, exploración y espacio creativo; colaboran con desarrollo de producto y canales tradicionales. El KR1 exige resultado concreto con negocio: al menos 12 ideas o prototipos en cartera validados para siguiente fase, no solo contar talleres. El KR2 mide que lo que negocio acepta llegue a TI: subir de 50% a 80% el porcentaje de prototipos aceptados que pasan a prueba de viabilidad, para que no se queden en el aire. El KR3 traduce todo en experiencia de cliente: subir el NPS omni-channel de 5.5 a 7.0, que es lo que el cliente percibe al final en todos los canales.",
  },
  {
    previewPageTitle: PIVOTE_NAMES[3],
    objective: "Escalar la agilidad en la función TI (SAFe, Scrum, DevOps) para reducir time-to-market y soportar una experiencia omni-channel excelente",
    period: defaultPeriodDB,
    kr1: {
      description: "Pasar de 15% a 60% de equipos SAFe con al menos un referente o coach con experiencia del antiguo TI online, de modo que su conocimiento semi-ágil acelere la adopción de SAFe para diciembre 2025",
      actual: 42,
      meta: 60,
      inicio: 15,
    },
    kr2: {
      description: "Aumentar el porcentaje de equipos con releases al menos mensuales (Scrum/SAFe) del 35% al 70% para fin de año",
      actual: 52,
      meta: 70,
      inicio: 35,
    },
    kr3: {
      description: "Reducir el tiempo medio desde idea de campaña o feature hasta producción de 20 semanas a 12 semanas para diciembre 2025",
      actual: 16,
      meta: 12,
      inicio: 20,
    },
    kpis: [
      { title: "Equipos con releases al menos mensuales", value: "52%", trend: "↑ +6% vs trimestre anterior" },
      { title: "Frecuencia de despliegues a producción (promedio por equipo/mes)", value: "2.4", trend: "↑ +0.3 vs mes anterior" },
      { title: "NPS interno sobre adopción de SAFe/ágil", value: "6.0/10", trend: "↑ +0.2 vs mes anterior" },
    ],
    reasoning: "El antiguo TI online de DB Vertrieb ya trabajaba con prácticas semi-ágiles (equipos estables, product owners, releases casi semanales). Tras la reintegración ya no hay dos TIs; el reto es escalar esa agilidad con SAFe, Scrum y DevOps. Por eso el KR1 usa a ese ex-TI online: que el 60% de los equipos SAFe tengan al menos un referente o coach con esa experiencia, para que su conocimiento acelere la adopción en el resto. El KR2 mide que más equipos trabajen en ciclos ágiles de verdad: pasar de 35% a 70% de equipos con releases al menos mensuales. El KR3 es el resultado que el negocio siente: reducir el tiempo desde una idea de campaña o feature hasta producción de 20 a 12 semanas, en línea con la meta del CIO de ser 'five times faster'.",
  },
];

export function getDefaultPivotes(count) {
  if (count === 4) {
    return DB_VERTRIEB_PIVOTES.map((p) => ({ ...p }));
  }
  if (count === 3) {
    return RAPS_PIVOTES.map((p) => ({ ...p }));
  }
  const names = PIVOTE_NAMES;
  return Array.from({ length: count }, (_, i) => ({
    ...getDefaultPreviewData(),
    previewPageTitle: names[i] != null ? names[i] : `Pivote ${i + 1}`,
  }));
}
