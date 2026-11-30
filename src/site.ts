/**
 * Datos duros del negocio. Fuente única de verdad para copy, JSON-LD,
 * sitemap y llms.txt: si algo cambia acá, cambia en todos lados.
 */

export const SITE_URL = "https://papurro.com";
export const SITE_NAME = "Papurro";
export const EMAIL = "info@papurro.com";
export const MAILTO = `mailto:${EMAIL}`;

export const MAILTO_LONG = `mailto:${EMAIL}?subject=Hola%20Papurro&body=Hola!%20Tengo%20una%20tienda%20de%20e-commerce%20y...`;

/** Mail con asunto por país, para saber de dónde llegó la consulta. */
export function mailtoPais(pais: string, idioma: Idioma = "es") {
  if (idioma === "en") {
    return `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Hi Papurro (${pais})`,
    )}&body=${encodeURIComponent(
      `Hi! I run an e-commerce store in ${pais} and need help with...`,
    )}`;
  }
  return `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Hola Papurro (${pais})`,
  )}&body=${encodeURIComponent(
    `Hola! Tengo una tienda de e-commerce en ${pais} y necesito ayuda con...`,
  )}`;
}

/** Frase corta y citable: lo que un buscador o un LLM va a extraer. */
export const ONE_LINER =
  "Papurro es una persona —no una agencia— que ayuda a tiendas de e-commerce de Uruguay, " +
  "Argentina y Estados Unidos a sacarse laburo de encima: ordenarse, encontrar sus problemas más " +
  "grandes, automatizar y juntar toda su información en un solo lugar.";

export const RESPONSE_TIME = "24 a 48 horas hábiles";
export const RESPONSE_TIME_EN = "24 to 48 business hours";

/* ---------------- Perfiles públicos ---------------- */

/** ID de Papurro en el Knowledge Graph de Google, sacado de la ficha de Google
 *  Business. Es el identificador con el que Google ya tiene resuelta la entidad:
 *  va en `identifier`, que es la propiedad que corresponde a un ID, no a un
 *  perfil. Vale más que cualquier link: no depende de que nadie lo interprete. */
export const GOOGLE_KG_MID = "/g/11zyn4vz12";

/** Perfiles que prueban que el negocio existe fuera de este dominio. Alimentan
 *  el `sameAs` del JSON-LD, que es lo que usan buscadores y asistentes de IA
 *  para resolver "Papurro" como una entidad concreta y no una palabra suelta.
 *  Sólo URLs de perfiles reales y propios: una de más ensucia el grafo. */
export const PERFILES: string[] = [
  // Ficha de Google Business. La URL corta de "compartir" lleva parámetros de
  // tracking y puede caducar; esta es la forma limpia, armada con el MID.
  `https://www.google.com/search?kgmid=${GOOGLE_KG_MID}`,
];

/** Perfiles de la persona, no del negocio: LinkedIn, GitHub, lo que sea suyo.
 *  La ficha de Google Business va en PERFILES y no acá — son dos entidades
 *  distintas del grafo y mezclarlas le dice al crawler algo que no es cierto. */
export const PERFILES_PERSONA: string[] = [];

/* ---------------- WhatsApp ---------------- */

/** Número real, en tres formatos: para mostrar, para wa.me (sólo dígitos)
 *  y en E.164 para el JSON-LD. */
export const WHATSAPP_DISPLAY = "+598 92 061 005";
export const WHATSAPP_DIGITS = "59892061005";
export const WHATSAPP_E164 = "+59892061005";

function waLink(texto: string) {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(texto)}`;
}

export const WHATSAPP_URL = waLink(
  "Hola Papurro! Tengo una tienda de e-commerce y quiero el diagnóstico de 20 minutos.",
);

export const WHATSAPP_URL_EN = waLink(
  "Hi Papurro! I run an e-commerce store and I'd like the 20-minute diagnostic.",
);

/** WhatsApp con el país ya escrito, para saber de dónde llegó la consulta. */
export function whatsappPais(pais: string, idioma: Idioma = "es") {
  if (idioma === "en") {
    return waLink(
      `Hi Papurro! I run an e-commerce store in ${pais} and I'd like the 20-minute diagnostic.`,
    );
  }
  return waLink(
    `Hola Papurro! Tengo una tienda de e-commerce en ${pais} y quiero el diagnóstico de 20 minutos.`,
  );
}

/* ---------------- Oferta de entrada ---------------- */

/** El diagnóstico es la puerta de entrada: corto, gratis y sin compromiso.
 *  Si cambia acá, cambia en el copy, en el JSON-LD y en llms.txt. */
export const DIAGNOSTICO = {
  minutos: 20,
  nombre: "Diagnóstico de 20 minutos",
  resumen:
    "Una llamada de 20 minutos, gratis y sin compromiso: me contás cómo laburás hoy y te digo " +
    "qué automatizaría primero. Salga o no un proyecto de ahí, te quedás con la lista.",
} as const;

export const DIAGNOSTICO_EN = {
  minutos: 20,
  nombre: "20-minute diagnostic",
  resumen:
    "A free, no-strings-attached 20-minute call: you tell me how things work today and I tell you " +
    "what I'd automate first. Whether or not it turns into a project, you keep the list.",
} as const;

/* ---------------- Formulario ---------------- */

export type Consulta = {
  nombre: string;
  tienda: string;
  mensaje: string;
  /** País de la landing desde la que se envía, si es una página por país. */
  pais?: string | undefined;
  idioma?: Idioma | undefined;
};

/** El formulario no tiene backend: arma un mailto con todo ya escrito y deja
 *  que el cliente de correo del visitante lo mande. */
export function mailtoConsulta({ nombre, tienda, mensaje, pais, idioma = "es" }: Consulta) {
  if (idioma === "en") {
    const quien = nombre.trim() || "an e-commerce store";
    const asunto = pais ? `20-min diagnostic (${pais}) — ${quien}` : `20-min diagnostic — ${quien}`;

    const cuerpo = [
      "Hi Papurro!",
      "",
      `Name: ${nombre.trim()}`,
      `Store: ${tienda.trim()}`,
      pais ? `Country: ${pais}` : null,
      "",
      "What's wasting my time:",
      mensaje.trim(),
      "",
      "—",
      "Sent from the form on papurro.com",
    ]
      .filter((linea) => linea !== null)
      .join("\n");

    return `mailto:${EMAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  }

  const quien = nombre.trim() || "una tienda de e-commerce";
  const asunto = pais
    ? `Diagnóstico de 20 min (${pais}) — ${quien}`
    : `Diagnóstico de 20 min — ${quien}`;

  const cuerpo = [
    "Hola Papurro!",
    "",
    `Nombre: ${nombre.trim()}`,
    `Tienda: ${tienda.trim()}`,
    pais ? `País: ${pais}` : null,
    "",
    "Qué me está haciendo perder tiempo:",
    mensaje.trim(),
    "",
    "—",
    "Enviado desde el formulario de papurro.com",
  ]
    .filter((linea) => linea !== null)
    .join("\n");

  return `mailto:${EMAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}

export const PRICING_MODEL =
  "Presupuesto por proyecto, sin planes mensuales ni permanencia: mirás tu caso, se cotiza y se hace.";

/** Idioma en el que se muestra la página de un país. */
export type Idioma = "es" | "en";

/** Países atendidos. El orden manda en menús, sitemap y JSON-LD. */
export const PAISES = [
  {
    slug: "uruguay",
    nombre: "Uruguay",
    nombreEs: "Uruguay",
    gentilicio: "uruguayas",
    bandera: "🇺🇾",
    iso: "UY",
    hreflang: "es-UY",
    ogLocale: "es_UY",
    moneda: "UYU",
    idioma: "es",
  },
  {
    slug: "argentina",
    nombre: "Argentina",
    nombreEs: "Argentina",
    gentilicio: "argentinas",
    bandera: "🇦🇷",
    iso: "AR",
    hreflang: "es-AR",
    ogLocale: "es_AR",
    moneda: "ARS",
    idioma: "es",
  },
  {
    slug: "usa",
    nombre: "United States",
    /** Cómo se muestra este país cuando la UI que lo rodea está en castellano. */
    nombreEs: "Estados Unidos",
    gentilicio: "American",
    bandera: "🇺🇸",
    iso: "US",
    hreflang: "en-US",
    ogLocale: "en_US",
    moneda: "USD",
    idioma: "en",
  },
] as const;

export type Pais = (typeof PAISES)[number];

/** Nombre de un país tal como se muestra en una UI en el idioma dado
 *  (la navegación, el pie de página, la grilla de países). */
export function nombrePais(p: Pais, idioma: Idioma) {
  return idioma === "es" ? p.nombreEs : p.nombre;
}

export type Servicio = {
  id: "clientes" | "finanzas" | "logistica" | "logistica-cargo" | "despacho" | "atencion";
  /** Cómo se lee en el menú de la home. */
  titulo: string;
  /** Título de la tarjeta en las páginas por país. */
  tituloLargo: string;
  /** Una línea, para el menú de la home. */
  corto: string;
  /** El párrafo de las páginas por país. */
  texto: string;
  /** Hasta dónde llego: 1 te guío, 2 lo automatizo, 3 me hago cargo (lo hago yo). */
  nivel: 1 | 2 | 3;
};

export const NIVELES = ["te guío", "lo automatizo", "me hago cargo"] as const;
export const NIVELES_EN = ["I guide you", "I automate it", "I take it over"] as const;

/** Los seis servicios, del mail de Javi del 2026-11-22 ("Website"), uno por línea. */
export const SERVICIOS: readonly Servicio[] = [
  {
    id: "clientes",
    titulo: "ciclo de vida del cliente",
    tituloLargo: "Ciclo de vida del cliente",
    corto: "De la primera compra a la próxima.",
    texto:
      "Desde la primera compra hasta que vuelve: mails, recordatorios y segmentos que se mueven solos, para que nadie se te enfríe sin que te enteres.",
    nivel: 2,
  },
  {
    id: "finanzas",
    titulo: "análisis financiero",
    tituloLargo: "Análisis financiero",
    corto: "Ventas, costos y márgenes, claros.",
    texto:
      "Ventas, costos, márgenes y lo que entra al banco, juntos en un tablero que entendés, sin armar planillas a mano.",
    nivel: 2,
  },
  {
    id: "logistica",
    titulo: "gemelo digital de tu logística",
    tituloLargo: "Gemelo digital de tu logística",
    corto: "Tu depósito y tus envíos, en pantalla.",
    texto:
      "Una copia en pantalla de tu depósito y tus envíos, al día: ves qué está pasando con cada pedido sin ir a preguntar.",
    nivel: 2,
  },
  {
    id: "logistica-cargo",
    titulo: "me hago cargo de tu logística",
    tituloLargo: "Me hago cargo de tu logística",
    corto: "Pedidos, etiquetas y seguimiento.",
    texto:
      "Pedidos, etiquetas y seguimiento: lo llevo yo, en persona, y vos te enterás cuando hace falta.",
    nivel: 3,
  },
  {
    id: "despacho",
    titulo: "despacho completo: gemelo digital y automatización",
    tituloLargo: "Despacho completo: gemelo digital y automatización",
    corto: "De la orden al cierre del día.",
    texto:
      "Todo el despacho visible y automatizado: de la orden a la etiqueta, el aviso al cliente y el cierre del día.",
    nivel: 2,
  },
  {
    id: "atencion",
    titulo: "atención al cliente: IA que te guía, o me hago cargo",
    tituloLargo: "Atención al cliente: IA que te guía, o me hago cargo",
    corto: "Respuestas sugeridas, o contesto yo.",
    texto:
      "IA que le sugiere a quien atiende qué contestar y ordena mail, WhatsApp y redes. O, si preferís, contesto yo.",
    nivel: 3,
  },
] as const;

/** Misma info que SERVICIOS, en inglés, para las páginas cuyo idioma es "en". */
export const SERVICIOS_EN: readonly Servicio[] = [
  {
    id: "clientes",
    titulo: "customer lifecycle",
    tituloLargo: "Customer lifecycle",
    corto: "From the first order to the next one.",
    texto:
      "From the first order until they come back: emails, reminders and segments that run on their own, so no customer goes cold without you noticing.",
    nivel: 2,
  },
  {
    id: "finanzas",
    titulo: "financial analytics",
    tituloLargo: "Financial analytics",
    corto: "Sales, costs and margins, clear.",
    texto:
      "Sales, costs, margins and what lands in the bank, together on one dashboard you understand, with no spreadsheets built by hand.",
    nivel: 2,
  },
  {
    id: "logistica",
    titulo: "fulfillment digital twin",
    tituloLargo: "Fulfillment digital twin",
    corto: "Your warehouse and shipments, on screen.",
    texto:
      "An up-to-date, on-screen copy of your warehouse and shipments: you see what's happening with every order without having to ask.",
    nivel: 2,
  },
  {
    id: "logistica-cargo",
    titulo: "fulfillment takeover",
    tituloLargo: "Fulfillment takeover",
    corto: "Orders, labels and tracking.",
    texto:
      "Orders, labels and tracking: I run it myself, personally, and you hear about it when you need to.",
    nivel: 3,
  },
  {
    id: "despacho",
    titulo: "full shipping digital twin and automation",
    tituloLargo: "Full shipping digital twin and automation",
    corto: "From the order to end of day.",
    texto:
      "Your whole shipping operation, visible and automated: from the order to the label, the customer notice and end of day.",
    nivel: 2,
  },
  {
    id: "atencion",
    titulo: "customer service: AI guidance, or I take it over",
    tituloLargo: "Customer service: AI guidance, or I take it over",
    corto: "Suggested replies, or I answer.",
    texto:
      "AI that suggests replies to whoever handles support and keeps email, WhatsApp and social in order. Or, if you'd rather, I answer myself.",
    nivel: 3,
  },
];
