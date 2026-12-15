// Copy del Homepage v1 — Español (/es). Fuente: "ezerangel.com — Arquitectura del sitio y copy del Homepage v1".
// Mismas claves que en.ts. No cambiar redacción sin actualizar el documento de copy.
import type { Messages } from "./en";

type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : T[K] extends readonly (infer U)[] ? readonly (U extends string ? string : DeepString<U>)[] : DeepString<T[K]> };

export const es: DeepString<Messages> = {
  meta: {
    title: "Ezequiel Rangel — Product engineer",
    description:
      "Ezequiel Rangel, product engineer en Mazatlán, México. Construyo primeras versiones de productos web y móviles: prototipos que la gente puede usar.",
    ogTitle: "Construyo primeras versiones.",
    ogLabel: "INICIO · ES",
  },
  global: {
    skipToContent: "Saltar al contenido",
    nav: { work: "Trabajo", services: "Servicios", writing: "Escritos", about: "Sobre mí", contact: "Contacto" },
    navLabel: "Principal",
    menu: { open: "Menú", close: "Cerrar" },
    theme: { label: "Tema", system: "Sistema", light: "Claro", dark: "Oscuro" },
    language: {
      label: "Idioma",
      switchTo: "EN",
      switchAriaLabel: "Leer esta página en inglés",
      // Se muestra en / a quien tiene el navegador en español: va en el idioma al que invita.
      suggestion: "Esta página también está en español.",
      suggestionLink: "Leerla en español →",
    },
    footer: { builtIn: "Hecho en Mazatlán, México.", privacy: "Privacidad", rss: "RSS", cookieSettings: "Preferencias de cookies" },
    cookies: {
      text: "Este sitio usa Google Analytics para saber qué páginas se leen. Solo se carga si aceptas.",
      accept: "Aceptar",
      decline: "Rechazar",
      privacy: "Privacidad",
      current: "elección actual",
    },
  },
  home: {
    hero: {
      name: "Ezequiel Rangel",
      descriptor: "Product engineer",
      tagline: { before: "Construyo ", emphasis: "primeras", after: " versiones." },
      lead: "Convierto ideas de producto en prototipos que funcionan y que la gente real puede usar. Llevo más de 10 años construyendo productos web y móviles.",
      cta: "Cuéntame qué quieres construir",
    },
    work: {
      label: "Trabajo",
      title: "Mira lo que construyo.",
      lead: "Dos productos propios, construidos de punta a punta. Muestran cómo trabajo.",
      allWork: "Todo el trabajo →",
      rowAriaLabel: "Mira cómo se construyó {name}",
    },
    how: {
      label: "Cómo construyo",
      title: "De la idea a algo que la gente puede usar.",
      steps: [
        {
          title: "Entender el problema.",
          text: "Empiezo por quién tiene el problema y qué debe pasar para resolverlo. El stack viene después.",
        },
        {
          title: "Construir la primera versión.",
          text: "Decido qué entra primero y qué se queda fuera. Después la diseño y la construyo de punta a punta.",
        },
        {
          title: "Ponerla en manos reales.",
          text: "La usa la gente que tiene el problema. Miro lo que hacen, no lo que dicen.",
        },
        {
          title: "Decidir el siguiente paso.",
          text: "El uso real decide qué construir después, qué cambiar y qué quitar.",
        },
      ],
      note: "La IA es parte de mi proceso. Los agentes me ayudan a construir más rápido; el resultado lo controlo yo.",
    },
    opinions: {
      label: "Opiniones",
      title: "Opiniones con las que construyo.",
      items: [
        "Un prototipo que nadie usa es un mockup caro.",
        "Elige el problema antes que el stack.",
        "La primera versión se valida con un usuario real, no con una presentación.",
        "No reconstruyas lo que ya existe; constrúyele encima.",
        "A tu cliente no le importa si usas TailwindCSS.",
        "La IA acelera al que ya sabe qué construir.",
      ],
    },
    writing: {
      label: "Escritos",
      title: "Notas de lo que construyo.",
      lead: "Escribo cuando un proyecto me enseña algo: lo que funcionó y lo que no.",
      readingTime: "{minutes} min de lectura",
      onlyInEnglish: "Solo en inglés",
      allWriting: "Todos los escritos →",
    },
    contact: {
      label: "Contacto",
      title: "Cuéntame qué quieres construir.",
      text: "Una idea de producto o un puesto en tu equipo. Con unas líneas basta para empezar.",
      copy: "Copiar",
      copied: "Copiado",
      copyAriaLabel: "Copiar correo",
      copiedAnnouncement: "Correo copiado al portapapeles",
    },
  },
  work: {
    // Fuente: "Arquitectura y copy de las páginas internas" (27 nov).
    index: {
      seoTitle: "Trabajo: productos de punta a punta · Ezequiel Rangel",
      description:
        "Fiscalio y Relay: productos que construí de punta a punta desde su primera versión. Además, trabajo para clientes con mi rol, el año y un enlace.",
      ogLabel: "TRABAJO · ES",
      ogTitle: "Lo que he construido.",
      kicker: "Trabajo",
      title: "Lo que he construido.",
      lead: "Primero van mis productos: muestran cómo decido qué construir. Abajo está el trabajo para clientes, donde la idea era de alguien más.",
      products: {
        label: "Productos",
        title: "Mis productos.",
        lead: "Los empiezo, los construyo de punta a punta y los pongo en manos de gente real.",
        facts: { role: "Rol", year: "Año", status: "Estado", stack: "Stack" },
        cta: "Mira cómo se construyó",
        visit: "Visitar {label}",
      },
      clients: {
        label: "Para clientes",
        title: "Construido para clientes.",
        lead: "Trabajo que entregué a clientes como ingeniero en ADHOC TI. Aquí no hay casos: qué construí, mi rol, el año y un enlace para verlo en vivo.",
        caption: "Trabajo para clientes",
        columns: { client: "Cliente", built: "Qué construí", role: "Rol", year: "Año", link: "Enlace" },
        visit: "Visitar",
        visitAriaLabel: "Visitar el sitio de {client} (se abre en otra pestaña)",
        confidential: "Cliente confidencial",
        underNda: "Bajo NDA",
        noLink: "Sin enlace público",
      },
    },
    case: {
      back: "← Trabajo",
      label: "CASO DE ESTUDIO",
      ogLabel: "CASO DE ESTUDIO · ES",
      facts: { role: "Rol", year: "Año", status: "Estado", platform: "Plataforma", builtWith: "Hecho con", links: "Enlaces" },
      // Igual que caseSections.es en lib/content.ts: los h2 de cada es.mdx.
      sections: ["El problema", "La decisión", "Cómo se construyó", "Dónde está hoy"],
      decision: { built: "Lo que construí primero", left: "Lo que dejé fuera" },
      ai: { product: "IA en el producto", workflow: "IA en mi proceso" },
      noResults: "Todavía no hay resultados que mostrar.",
      next: "Siguiente proyecto",
      nextAriaLabel: "Siguiente proyecto: {name}",
    },
  },
  writing: {
    index: {
      seoTitle: "Escritos: notas de lo que construyo · Ezequiel Rangel",
      description:
        "Notas técnicas de un product engineer en México: las decisiones detrás de lo que construyo, código que funcionó y lo que no. En inglés y en español.",
      ogLabel: "ESCRITOS · ES",
      kicker: "Escritos",
      title: "Notas de lo que construyo.",
      lead: "Notas técnicas y las decisiones detrás de lo que construyo. Cada una dice en qué idioma está.",
      rss: "Suscríbete por RSS",
      label: "Todos los escritos",
      yearCount: { one: "{count} texto", other: "{count} textos" },
      empty: "La primera nota viene en camino.",
      onlyInEnglish: "Solo en inglés",
      readingTime: "{minutes} min de lectura",
    },
    article: {
      back: "← Escritos",
      label: "Artículo",
      ogLabel: "ESCRITOS · ES",
      facts: { published: "Publicado", updated: "Actualizado", language: "Idioma", reading: "Lectura" },
      readingTime: "{minutes} min de lectura",
      otherLanguage: "También en inglés →",
      toc: "En esta página",
      note: "Nota",
      code: { copy: "Copiar", copied: "Copiado", ariaLabel: "Copiar código", announcement: "Código copiado al portapapeles" },
      aging: "Escrito en {year}. Algunos detalles pueden estar desactualizados.",
      published: "Publicado el {date}",
      edit: "Editar en GitHub",
      more: { label: "Más escritos", title: "Sigue leyendo", all: "Todos los escritos →" },
      demo: { reset: "Reiniciar", star: "{count} de 5 estrellas" },
    },
  },
  about: {
    seoTitle: "Sobre mí: product engineer en Mazatlán · Ezequiel Rangel",
    description:
      "Soy Ezequiel Rangel, product engineer en Mazatlán, México. Más de 10 años construyendo productos web y móviles. Cómo trabajo y qué estoy buscando.",
    ogLabel: "SOBRE MÍ · ES",
    kicker: "Sobre mí",
    title: "Llevo más de 10 años construyendo producto.",
    bio: "Soy Ezequiel Rangel, product engineer en Mazatlán, México. Llevo más de 10 años construyendo productos web y móviles. Hoy construyo primeras versiones: prototipos que funcionan y que la gente puede usar.",
    products: { before: "Entre mis productos están ", and: " y ", after: "." },
    facts: {
      basedIn: { label: "Vivo en", value: "Mazatlán, México" },
      timeZone: { label: "Zona horaria", value: "UTC−7" },
      languages: { label: "Idiomas", value: "español · inglés" },
      email: { label: "Correo" },
    },
    path: {
      label: "Trayectoria",
      title: "Dónde he construido.",
      now: "hoy",
      allWork: "Todo el trabajo →",
    },
    how: {
      label: "Cómo trabajo",
      title: "Cómo trabajo.",
      items: [
        { title: "Remoto, desde Mazatlán.", text: "Trabajo en UTC−7." },
        { title: "En español o en inglés.", text: "Escribo, hablo y entrego en los dos. El trabajo no cambia con el idioma." },
        { title: "De punta a punta.", text: "Diseño y construyo toda la primera versión, de la interfaz a los datos." },
        { title: "IA en un ciclo que yo controlo.", text: "Los agentes me ayudan a planear, construir y revisar. Ningún cambio sale sin que yo lo lea." },
      ],
    },
    seek: {
      label: "Qué busco",
      title: "Qué busco.",
      teams: {
        kicker: "Para equipos",
        title: "Un puesto en un equipo de producto.",
        text: "Product Engineer o Forward Deployed Engineer, donde me haga cargo de un producto desde la idea hasta su uso real.",
        link: "Cuéntame del puesto →",
        subject: "Puesto",
      },
      founders: {
        kicker: "Para fundadores",
        title: "Una primera versión por construir.",
        text: "Tienes una idea de producto y necesitas verla funcionando con gente real. Construyo esa primera versión contigo.",
        link: "Cuéntame tu idea →",
        subject: "Idea",
      },
    },
  },
  privacy: {
    // BORRADOR, sin revisión legal.
    seoTitle: "Privacidad · Ezequiel Rangel",
    description:
      "Qué datos recoge ezerangel.com y para qué: Google Analytics solo con tu consentimiento y tu correo solo para responderte cuando me escribes. Nada más.",
    kicker: "Privacidad",
    title: "Aviso de privacidad.",
    lead: "Qué recoge este sitio, para qué y cómo cambiar de opinión. Corto a propósito.",
    facts: {
      updated: { label: "Actualizado", value: "27 nov 2026" },
      appliesTo: { label: "Aplica a", value: "ezerangel.com" },
      contact: { label: "Contacto" },
    },
    toc: "En esta página",
    sections: {
      responsible: {
        title: "Quién es responsable",
        text: [
          "Este sitio es de Ezequiel Rangel, product engineer en Mazatlán, Sinaloa, México.",
          "Para cualquier tema sobre tus datos, escribe a {email}.",
        ],
      },
      collect: {
        title: "Qué recojo",
        text: [
          "Nada sobre ti, salvo que aceptes la analítica. Vercel, que aloja el sitio, ve datos técnicos básicos de cada visita (más abajo).",
          "Si aceptas, Google Analytics 4 registra qué páginas visitas, cómo llegaste, tu dispositivo y navegador, y tu ubicación aproximada. Lo uso para saber qué páginas se leen. No vendo estos datos.",
          "Si me escribes, guardo tu correo y tu mensaje solo para responderte.",
        ],
      },
      cookies: {
        title: "Cookies",
        intro: "Estas son las únicas cookies que crea este sitio, y solo después de que aceptas.",
        columns: { name: "Nombre", purpose: "Para qué", duration: "Duración" },
        rows: [
          { name: "_ga", purpose: "Distingue visitas (Google Analytics)", duration: "2 años" },
          { name: "_ga_PRVB43G65X", purpose: "Mantiene el estado de la sesión (Google Analytics)", duration: "2 años" },
        ],
        outro: "Tu elección de cookies, tu tema y tu idioma se guardan en tu navegador y nunca me llegan.",
      },
      processors: {
        title: "Quién más los procesa",
        text: [
          "Google procesa los datos de analítica. Vercel aloja el sitio y procesa datos técnicos de cada visita para servir las páginas.",
        ],
      },
      rights: {
        title: "Tu elección y tus derechos",
        text: [
          "Puedes cambiar tu elección de cookies cuando quieras. También puedes pedir ver, corregir o borrar tus datos, oponerte a su uso (derechos ARCO) o retirar tu consentimiento escribiendo a {email}.",
        ],
        change: "Cambiar elección de cookies",
        google: "Política de privacidad de Google",
      },
      changes: {
        title: "Cambios",
        text: ["Si este aviso cambia, la fecha de arriba también cambia."],
      },
    },
  },
  services: {
    // /es/services. Fuente: "ezerangel.com — /services: arquitectura, copy y medición v1" (3 dic 2026).
    // Precios, ids y plazos viven en config/services.ts; {price} se llena desde ahí.
    seoTitle: "Desarrollo de apps a precio fijo · Ezequiel Rangel",
    description:
      "Construyo la primera versión de tu app web o móvil, a precio fijo y lista para usuarios reales. Para fundadores sin equipo técnico. Desde $250 USD.",
    ogTitle: "Tu primera versión, en manos de usuarios reales en semanas.",
    ogLabel: "SERVICIOS · ES",
    hero: {
      // La énfasis va en itálica Instrument Serif. El cursor de bloque va justo después del punto.
      title: { before: "Tu primera ", emphasis: "app web o móvil", after: ", en manos de usuarios reales en semanas." },
      lead: "La construyo para fundadores sin equipo técnico: un ingeniero sénior de la idea al lanzamiento. Precio fijo, pagado por etapas.",
      cta: "Cuéntame qué quieres construir",
      note: "Llamada gratis de 20 min · Respondo el mismo día",
      prices: "Ver precios ↓",
    },
    socialProof: {
      label: "En sus palabras",
      translated: "Traducido del español",
    },
    nextStep: {
      title: "Descubre qué construir primero.",
      text: "$250 y una semana. Te llevas qué construir primero, cuánto cuesta y cuánto tarda, por escrito, y te lo acredito si construyo tu primera versión.",
      cta: "Empezar con el diagnóstico",
      offers: "Ver las cuatro ofertas ↓",
    },
    fit: {
      label: "Para quién es",
      title: "Para fundadores que necesitan lanzar, no armar un equipo.",
      yes: {
        title: "Es para ti si",
        items: [
          "Tienes una idea o un prototipo, y nadie técnico en tu equipo.",
          "Necesitas una app web o móvil.",
          "Quieres usuarios reales probándola en semanas, no en meses.",
          "Quieres saber el precio antes de empezar.",
        ],
      },
      no: {
        title: "No es para ti si",
        items: [
          "Necesitas un equipo de diez personas durante un año.",
          "Quieres pagar por hora sin fecha de cierre.",
          "Buscas un sitio web para promocionar tu negocio local.",
        ],
      },
    },
    offers: {
      label: "Servicios",
      title: "Empieza chico. Crece cuando funcione.",
      lead: "Cada oferta tiene precio fijo y plazo. Casi todos los proyectos empiezan con el diagnóstico: cuesta poco y define el precio de todo lo demás.",
      includes: "Incluye",
      items: {
        diagnosis: {
          name: "Diagnóstico de primera versión",
          result: "Sabrás qué construir primero, cuánto cuesta y cuánto tarda.",
          pitch:
            "Tú traes la idea o el prototipo a medias. Yo lo convierto en un alcance que puedes presupuestar y en un precio fijo para construirlo. Si seguimos, el diagnóstico se descuenta de la primera versión.",
          price: "{price} USD",
          priceNote: "Se descuenta completo si después contratas la primera versión.",
          groups: [
            {
              title: "",
              items: [
                "Alcance: qué entra primero y qué se queda fuera.",
                "Riesgos de producto y técnicos, y cómo bajarlos.",
                "Un plan por etapas.",
                "Precio fijo y plazo para construirla.",
                "Todo por escrito, para usarlo conmigo o con quien tú quieras.",
              ],
            },
          ],
          requirement: "",
          timeline: "1 semana",
          cta: "Empezar con el diagnóstico",
        },
        launch: {
          name: "Lanza lo que ya construiste",
          result: "Tienes algo hecho. Te lo dejo en manos de usuarios reales.",
          pitch:
            "Ya lo construiste; solo falta que llegue a usuarios. Lo despliego en tus propias cuentas, llevo la revisión de App Store y Google Play y resuelvo los rechazos hasta que esté publicado.",
          price: "{price} USD por lanzamiento",
          priceNote: "Una web app es un lanzamiento. Cada store es un lanzamiento.",
          groups: [
            {
              title: "Web app",
              items: [
                "Desplegada a producción en tus propias cuentas.",
                "Tu dominio conectado y con HTTPS.",
                "¿Todavía no tienes infraestructura? Te recomiendo la que le conviene a tu producto.",
              ],
            },
            {
              title: "App Store y Google Play",
              items: [
                "Build firmada y lista para revisión.",
                "Ficha de la tienda configurada.",
                "Envío a revisión, y me encargo de los rechazos hasta que la app esté publicada.",
              ],
            },
          ],
          requirement: "Todo vive en tus cuentas. El hosting y las cuotas de desarrollador los pagas tú, directo a cada proveedor.",
          timeline: "1 a 2 semanas",
          cta: "Lanzar lo que construí",
        },
        first_version: {
          name: "Primera versión",
          result: "Un producto web o móvil que gente real puede usar.",
          pitch:
            "La primera versión es la app más corta que alguien pagaría por usar. Recortamos lo que no prueba la idea y construyo el resto en etapas que puedes probar cada semana.",
          price: "Desde {price} USD",
          priceNote: "Precio fijo, definido en el diagnóstico.",
          groups: [
            {
              title: "",
              items: [
                "Diseño y construcción de punta a punta.",
                "Web o móvil.",
                "Se entrega y se paga por etapas.",
                "Avances que puedes probar cada semana.",
                "El código y las cuentas son tuyos.",
              ],
            },
          ],
          requirement: "",
          timeline: "4 a 8 semanas",
          cta: "Construir mi primera versión",
        },
        support: {
          name: "Mantenimiento",
          result: "Sigue mejorándola con lo que te dicen tus usuarios.",
          pitch:
            "El lanzamiento es cuando empiezan los comentarios. Sigo mes a mes para arreglar lo que estorba a tus usuarios y actualizar la app cuando Apple o Google cambian sus reglas.",
          price: "Desde {price} USD/mes",
          // PENDIENTE: condiciones de cancelación.
          priceNote: "Mes a mes. [CONDICIONES DE CANCELACIÓN]",
          groups: [
            {
              title: "",
              items: ["8 horas al mes para mejoras y soporte.", "Actualizaciones cuando Apple o Google cambian sus reglas."],
            },
          ],
          requirement: "",
          timeline: "Mensual",
          cta: "Preguntar por el mantenimiento",
        },
      },
      pricesNote:
        "Precios en dólares. Si necesitas factura en México, se suma el IVA. Pagas por transferencia: SPEI o CoDi en México, Payoneer desde el extranjero.",
      launchClients: {
        title: "3 lugares con 10% de descuento.",
        text: "Estoy tomando a mis primeros clientes con esta oferta. A cambio, te pido un caso de estudio y un testimonio público si quedas contento.",
        closed: "Los lugares de lanzamiento ya se tomaron. Aplican los precios normales.",
      },
      notSure: "¿No sabes cuál te conviene? Empieza por el diagnóstico →",
    },
    compare: {
      label: "Tus opciones",
      title: "Otras formas de tener tu primera versión.",
      lead: "Cada una le sirve a alguien. Esto es lo que te cuesta cada una.",
      columns: { option: "Opción", get: "Lo que ganas", cost: "Lo que te cuesta" },
      rows: [
        { option: "Una agencia", get: "Un equipo completo", cost: "Pagas su estructura y tarda meses." },
        { option: "Un freelancer de marketplace", get: "Tarifas bajas por hora", cost: "Es difícil saber a quién contrataste hasta que ya pagaste." },
        { option: "Herramientas no-code", get: "Un arranque rápido y barato", cost: "Te topas con un límite cuando el producto crece." },
        { option: "Un socio técnico", get: "Alguien comprometido a largo plazo", cost: "Una parte de tu empresa, y meses para encontrarlo." },
        { option: "Esperar", get: "Nada que pagar", cost: "La idea sigue sin probarse." },
      ],
      me: {
        option: "Trabajar conmigo",
        get: "Web y móvil, lanzada para usuarios reales, con la misma persona que la construye",
        cost: "Un precio fijo, desde $250 USD.",
      },
      after: "Mira qué incluye el diagnóstico ↑",
    },
    process: {
      label: "Cómo trabajo",
      title: "Cada paso tiene su oferta.",
      tags: ["Diagnóstico", "Primera versión", "Lanzamiento", "Mantenimiento"],
    },
    proof: {
      label: "Pruebas",
      title: "Productos que construí de punta a punta.",
      lead: "No solo construyo para clientes. Construyo productos propios y los pongo frente a usuarios reales.",
      betaUsers: "{count} personas lo usan en la beta.",
      testimonials: {
        label: "Testimonios",
        slide: "{current} de {total}",
        previous: "Testimonio anterior",
        next: "Testimonio siguiente",
        translated: "Traducido del español",
        linkedin: "Verlo en LinkedIn ↗",
      },
      allWork: "Todo el trabajo",
    },
    next: {
      label: "Qué pasa después",
      title: "Tres pasos y sabrás el precio.",
      steps: [
        "Te respondo el mismo día hábil. Vas a recibir preguntas, no un discurso de venta.",
        "Platicamos 20 minutos. No cuesta, y puedes agendarlo en cuanto me escribes.",
        "Recibes una propuesta con precio fijo. Si la idea es nueva, empieza con el diagnóstico.",
      ],
    },
    faq: {
      label: "Preguntas",
      title: "Antes de escribirme.",
      items: [
        {
          q: "No sé exactamente qué necesito. ¿Puedo escribirte igual?",
          a: "Sí. Para eso existe el diagnóstico. Tú traes el problema y juntos decidimos qué construir primero.",
        },
        {
          q: "¿La llamada de 20 minutos cuesta?",
          a: "No. La llamada es para entender tu idea. El diagnóstico es el paso pagado, y se descuenta si seguimos.",
        },
        {
          q: "¿De quién es el código?",
          a: "Tuyo. El código, el repositorio, el hosting y las cuentas de las stores están a tu nombre desde el primer día. Sus costos los pagas directo a cada proveedor, así tu producto nunca depende de mí para seguir en línea.",
        },
        {
          q: "¿Cómo se paga?",
          a: "El diagnóstico se paga por adelantado. La primera versión se paga por etapas, conforme se entrega cada una. Todo es por transferencia: SPEI o CoDi en México, Payoneer desde el extranjero.",
        },
        {
          q: "¿Qué pasa si algo se retrasa?",
          a: "Te aviso en cuanto lo sé, con la causa y la nueva fecha. Un retraso de mi lado no cambia el precio fijo.",
        },
        {
          q: "¿Y si el proyecto cambia a medio camino?",
          a: "Va a cambiar un poco. Los cambios chicos caben en la etapa actual. Los grandes se vuelven una etapa nueva con su propio precio.",
        },
        {
          q: "¿Puedes trabajar con el código que ya tengo?",
          a: "Sí. Antes de proponer reescribir, reviso qué se puede aprovechar. Construir encima suele ser más rápido.",
        },
        {
          q: "¿Trabajas con clientes fuera de México?",
          a: "Sí. Trabajo en inglés y en español, y cobro en dólares.",
        },
        {
          q: "¿Usas IA para construir?",
          a: "Sí. Los agentes me ayudan a construir más rápido. Cada decisión y cada línea que se publica la reviso yo.",
        },
        { q: "¿Firmas un acuerdo de confidencialidad?", a: "Sí, antes de que me cuentes los detalles." },
      ],
    },
    contact: {
      label: "Contacto",
      title: "Cuéntame qué quieres construir.",
      text: "Cuatro campos, dos minutos. Te respondo el mismo día hábil.",
      book: "¿Prefieres hablar primero? Agenda 20 minutos →",
      writeTo: "O escríbeme:",
      recruit: { text: "¿Es para un puesto en tu equipo? Escríbeme directo, o ", link: "conoce más de mí →" },
    },
    form: {
      ariaLabel: "Cuéntame de tu proyecto",
      offerLine: { chosen: "Te interesa:", change: "Cambiar", none: "¿No sabes qué necesitas? Está bien.", select: "Oferta", notSure: "Todavía no sé" },
      honeypot: "Sitio web",
      name: { label: "Nombre", missing: "Escribe tu nombre." },
      email: {
        label: "Correo",
        help: "Aquí te respondo.",
        missing: "Escribe tu correo para poder responderte.",
        invalid: "Ese correo no parece válido. Revísalo.",
      },
      idea: {
        label: "¿Qué quieres construir?",
        help: "Con dos o tres líneas basta: para quién es y qué problema resuelve.",
        missing: "Cuéntame un poco más de tu idea.",
      },
      budget: {
        label: "Presupuesto",
        help: "Un rango aproximado está bien.",
        missing: "Elige un rango, aunque sea aproximado.",
        options: {
          lt_1k: "Menos de $1,000 USD",
          "1k_3k": "$1,000 a $3,000 USD",
          "3k_8k": "$3,000 a $8,000 USD",
          gt_8k: "Más de $8,000 USD",
          unsure: "Todavía no lo sé",
        },
      },
      submit: "Enviar mi idea",
      sending: "Enviando…",
      privacy: "Solo uso estos datos para responderte.",
      privacyLink: "Privacidad",
      summary: { one: "Revisa 1 campo antes de enviar.", other: "Revisa {count} campos antes de enviar." },
      serverError: "No se envió. Escríbeme a {email} y te respondo igual.",
      success: {
        title: "Recibido, {name}.",
        text: "Te respondo hoy si es día hábil, o el siguiente. También te mandé un correo con una copia.",
        invite: "¿Quieres avanzar más rápido? Escoge un horario para platicar 20 minutos.",
        book: "Agendar 20 minutos",
        back: "Volver a servicios",
      },
    },
    autoReply: {
      subject: "Recibí tu idea, {name}",
      greeting: "Hola, {name}. Gracias por escribirme. Leo cada mensaje yo mismo y te respondo hoy si es día hábil, o el siguiente.",
      booking: "Si prefieres platicar, escoge un horario para una llamada de 20 minutos: {link}",
      idea: "Esto es lo que me mandaste:",
      signature: "Ezequiel Rangel\nezerangel.com",
    },
    booked: {
      seoTitle: "Nos vemos pronto · Ezequiel Rangel",
      kicker: "Servicios · Agendado",
      title: "Nos vemos pronto.",
      text: "La invitación está en tu correo. Si surge algo, desde ahí la puedes mover.",
      next: "Mientras tanto: mira cómo se construyó Fiscalio →",
    },
  },
  notFound: {
    seoTitle: "Página no encontrada · Ezequiel Rangel",
    label: "404 · No encontrada",
    text: "Esta página no existe. Esto sí:",
    links: [
      { path: "/", title: "Inicio", text: "Construyo primeras versiones." },
      { path: "/work", title: "Trabajo", text: "Mis productos y el trabajo para clientes." },
      { path: "/writing", title: "Escritos", text: "Notas de lo que construyo." },
    ],
    mail: "¿Buscas algo en particular?",
  },
  retired: {
    seoTitle: "Página retirada · Ezequiel Rangel",
    label: "410 · Retirada",
    text: "Retiré esta página. Esto es lo que construyo ahora:",
  },
};
