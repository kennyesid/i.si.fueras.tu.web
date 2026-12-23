import { DatabaseService } from "@/lib/dataBase/databaseService";
import type { VoucherProgram } from "@/types";
import { configService } from "./configService";

const groupId = configService.getGroupId();
const programDbService = new DatabaseService<VoucherProgram>("voucher_programs", groupId, true);

export const LATAM_PILLAR_SHOWCASE_DATA: VoucherProgram[] = [
  {
    id: 1,
    slug: "vales-nominativos-trazables",
    title: "¿Y si fueras tú?",
    subtitle:
      "Nadie sabe qué tan grande es el problema de otro hasta que lo vive. Detrás de cada mirada hay un padre y una madre que no puden dar de comer a sus hijos, un niño que calló su enfermedad por no tener dinero. Hoy puedes ser la razón por la que alguien respire tranquilo: ayudar a uno es cambiar la vida de muchos.",
    badgeLabel: "14º Premios #LatamDigital",
    categoryId: 1,
    category: "commerce",
    typeVisual: "multiple",
    typeCarousel: "line",
    imageUrl:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=85",
    imageUrlArray: [
      {
        id: 1,
        name: "Un futuro que empieza hoy",
        description:
          "Cuando extiendes la mano, no solo cambias el día de un niño: cambias su historia, la de su familia y la de su mañana. Ayudar a uno es transformar a muchos.",
        imageUrl: "./images/portal/help_02.jpg",
        imageHover: "./images/portal/help_convert_02.jpeg",
      },
      {
        id: 2,
        name: "El abuelo que aún sonríe",
        description:
          "Años de trabajo no deberían terminar en la indiferencia. Un vale de comida o medicina le devuelve la tranquilidad de saber que alguien lo vio.",
        imageUrl: "./images/portal/help_03.jpg",
        imageHover: "./images/portal/help_convert_03.jpeg",
      },
      {
        id: 3,
        name: "La dignidad de una madre",
        description:
          "Ella no pide caridad: pide una oportunidad para su hijo. Tu ayuda no solo le da alimento, le devuelve la esperanza de un futuro distinto para los dos.",
        imageUrl: "./images/portal/help_08.png",
        imageHover: "./images/portal/help_convert_08.jpeg",
      },
      {
        id: 4,
        name: "Una infancia que merece más",
        description:
          "Detrás de esa mirada hay sueños que no deberían esperar. Con tu apoyo, una niña deja de vender en la calle y empieza a vivir su infancia.",
        imageUrl: "./images/portal/help_09.jpg",
        imageHover: "./images/portal/help_convert_09.jpeg",
      },
      {
        id: 5,
        name: "Dos vidas, un mismo apoyo",
        description:
          "Ayudar a esta madre es ayudar también a su pequeño. Un solo gesto tuyo puede cambiar el presente y el futuro de una familia entera.",
        imageUrl: "./images/portal/help_11.jpg",
        imageHover: "./images/portal/help_convert_11.jpeg",
      },
      {
        id: 6,
        name: "La salud no debería tener precio",
        description:
          "Para un niño enfermo, cada día cuenta. Tu ayuda se convierte en medicinas, en descanso, en la posibilidad de volver a jugar.",
        imageUrl: "./images/portal/help_06.jpg",
        imageHover: "./images/portal/help_convert_06.jpeg",
      },
      {
        id: 7,
        name: "Un niño con una canasta llena de esperanza",
        description:
          "Él carga más de lo que su edad merece. Con tu apoyo, esa canasta deja de ser trabajo y se convierte en el camino hacia sus sueños.",
        imageUrl: "./images/portal/help_01.jpg",
        imageHover: "./images/portal/help_convert_01.jpeg",
      },
      {
        id: 8,
        name: "Una infancia que no debería trabajar",
        description:
          "Mientras otros niños juegan, él lustra zapatos para llevar algo a casa. Tu ayuda no le quita su esfuerzo: le devuelve lo que nunca debió perder, su infancia. Ayudar a uno es cambiar la vida de muchos.",
        imageUrl: "./images/portal/help_12.jpg",
        imageHover: "./images/portal/help_convert_12.jpeg",
      },
    ],
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Simular Aporte Trazable",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      VerificacionIdentidad: "7 días + 2 referencias verificables",
      CanjePresencial: "Cédula de Identidad + código de seguridad",
      ComisionBeneficiario: "0% descuento sobre la ayuda",
      Escalamiento: "Piloto Bolivia → Toda Latinoamérica",
    },
    sortOrder: 1,
    state: true,
    groupId: 1,
    pillarDetails: [
      {
        id: 101,
        programId: 1,
        name: "100% Destino Verificable",
        description:
          "El donante elige el rubro (salud, alimentación básica o educación) y valida el canje en comercio aliado.",
        state: true,
        groupId: 1,
      },
    ],
    metricDetails: [
      { id: 201, programId: 1, label: "Ciclo de Verificación", value: "7 días", state: true, groupId: 1 },
    ],
  },
  {
    id: 2,
    slug: "conoce-la-iniciativa",
    title: "Conoce nuestra iniciativa",
    subtitle:
      "Por qué existe «Y si fueras tú»: una plataforma que convierte la solidaridad en ayuda concreta, transparente y verificable.",
    badgeLabel: "02 · Nuestra razón de ser",
    categoryId: 2,
    category: "education",
    imageUrl: "./images/portal/help_02.jpg",
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Quiero ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Origen: "Nace en Bolivia y se proyecta a toda Latinoamérica",
      PreguntaBase: "¿Y si la persona que hoy necesita ayuda fueras tú?",
      Enfoque: "Tecnología + validación humana + alianzas comerciales",
    },
    sortOrder: 2,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "narrative",
        eyebrow: "Nuestra historia",
        title: "El origen de la iniciativa",
        items: [
          {
            description:
              "Y si fueras tú nace en Bolivia al ver de cerca una realidad que se repite en toda Latinoamérica: adultos mayores que venden dulces en las calles, madres que no alcanzan a cubrir la alimentación de sus hijos y pacientes que no pueden pagar sus medicamentos.",
          },
          {
            description:
              "Muchas personas quieren ayudar, pero no saben a quién, cómo ni si su aporte llegará realmente. Decidimos construir un puente entre dos realidades: quienes necesitan apoyo y quienes desean brindarlo con confianza.",
          },
        ],
        quote:
          "No buscamos cambiar el mundo de un día para otro. Buscamos cambiar la realidad de una persona a la vez.",
      },
      {
        type: "cards",
        eyebrow: "Misión y visión",
        title: "Hacia dónde caminamos",
        items: [
          {
            id: "mision",
            icon: "Target",
            name: "Misión",
            description:
              "Conectar a personas en situación de vulnerabilidad con ciudadanos, empresas y organizaciones que quieran ayudar, garantizando que cada aporte se convierta en bienes y servicios esenciales verificables.",
          },
          {
            id: "vision",
            icon: "Eye",
            name: "Visión",
            description:
              "Ser la plataforma de referencia en Latinoamérica para la gestión de ayuda social verificable, uniendo comunidades vulnerables con una red solidaria de personas y empresas.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Nuestro propósito",
        title: "Para qué existimos",
        items: [
          {
            id: "proposito-ayuda",
            icon: "Heart",
            name: "Ayuda que llega",
            description:
              "Convertir la intención de ayudar en vales digitales que se traducen directamente en alimentos, medicamentos y educación.",
          },
          {
            id: "proposito-confianza",
            icon: "ShieldCheck",
            name: "Confianza verificable",
            description:
              "Cada caso se valida y cada aporte se traza. El donante sabe exactamente en qué se convierte su ayuda.",
          },
          {
            id: "proposito-puente",
            icon: "Globe",
            name: "Puente regional",
            description:
              "Acercar a personas solidarias de cualquier país a comunidades vulnerables de Latinoamérica.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Valores",
        title: "Nuestros valores",
        items: [
          {
            id: "valor-solidaridad",
            icon: "HeartHandshake",
            name: "Solidaridad",
            description: "Creemos en la ayuda que dignifica y respeta la historia de cada persona.",
          },
          {
            id: "valor-transparencia",
            icon: "ShieldCheck",
            name: "Transparencia",
            description: "Mostramos el destino de cada aporte, sin cifras ficticias ni promesas vacías.",
          },
          {
            id: "valor-empatia",
            icon: "Users",
            name: "Empatía",
            description: "Antes de juzgar una situación, nos preguntamos: ¿y si fueras tú?",
          },
          {
            id: "valor-dignidad",
            icon: "Scale",
            name: "Dignidad",
            description:
              "Protegemos la privacidad y permitimos el anonimato en los casos que lo requieran.",
          },
        ],
      },
      {
        type: "narrative",
        eyebrow: "Compromiso regional",
        title: "Nuestro compromiso con Latinoamérica",
        items: [
          {
            description:
              "Comenzamos con un proyecto piloto en Bolivia para validar el modelo operativo y construir confianza. Desde ahí, adaptaremos los mecanismos de validación, pago y canje de vales a cada país de la región.",
          },
          {
            description:
              "Buscamos un ecosistema donde la solidaridad no dependa solo de la voluntad, sino que cuente con mecanismos tecnológicos que la hagan verificable, sostenible y escalable.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "personas-que-necesitan-ayuda",
    title: "Personas que necesitan ayuda",
    subtitle:
      "Un catálogo de casos verificados. Conoce necesidades reales, comprende la situación y decide cómo ayudar.",
    badgeLabel: "03 · Catálogo de casos",
    categoryId: 3,
    category: "health",
    imageUrl: "./images/portal/help_01.jpg",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Quiero ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Publicacion: "Solo tras completar la validación",
      Privacidad: "Datos sensibles fuera del perfil público",
      Filtros: "País, ciudad y tipo de necesidad",
    },
    sortOrder: 3,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "catalog",
        eyebrow: "Casos verificados",
        title: "Explora por necesidad",
        description: "Filtra los casos por ubicación y tipo de necesidad para encontrar dónde quieres ayudar.",
        tags: [
          "País y ciudad",
          "Alimentación",
          "Salud y medicamentos",
          "Educación",
          "Adultos mayores",
          "Familias vulnerables",
          "Vivienda y necesidades básicas",
        ],
        items: [
          {
            id: "caso-alimentacion",
            name: "Comedor para tres hermanos",
            label: "El Alto · Alimentación",
            value: "Vale de alimentos",
            description:
              "Una madre sostiene sola el hogar y no alcanza a cubrir la alimentación diaria de sus hijos.",
            imageUrl: "./images/portal/help_02.jpg",
          },
          {
            id: "caso-salud",
            name: "Tratamiento para un adulto mayor",
            label: "La Paz · Salud y medicamentos",
            value: "Vale de farmacia",
            description:
              "Un adulto mayor requiere medicamentos permanentes que su pensión no alcanza a cubrir.",
            imageUrl: "./images/portal/help_03.jpg",
          },
          {
            id: "caso-educacion",
            name: "Útiles para volver a clases",
            label: "Cochabamba · Educación",
            value: "Vale educativo",
            description:
              "Un estudiante retoma sus estudios y su familia no puede costear los materiales.",
            imageUrl: "./images/portal/help_09.jpg",
          },
          {
            id: "caso-adultos-mayores",
            name: "Almuerzos para un abuelo en la calle",
            label: "Santa Cruz · Adultos mayores",
            value: "Vale de restaurante",
            description:
              "Trabajó toda su vida y hoy vende dulces en la calle para comer cada día.",
            imageUrl: "./images/portal/help_06.jpg",
          },
          {
            id: "caso-familia",
            name: "Canasta básica para una familia numerosa",
            label: "Oruro · Familias vulnerables",
            value: "Vale de supermercado",
            description:
              "Seis integrantes, un solo ingreso informal y gastos que superan lo que ingresa al hogar.",
            imageUrl: "./images/portal/help_11.jpg",
          },
          {
            id: "caso-vivienda",
            name: "Necesidades básicas del hogar",
            label: "Potosí · Vivienda y necesidades básicas",
            value: "Vale de materiales",
            description:
              "Una familia vive en una vivienda deteriorada y sin servicios básicos completos.",
            imageUrl: "./images/portal/help_12.jpg",
          },
        ],
        note: "Los casos mostrados son ejemplos del formato de ficha pública. Ningún caso real se publica hasta completar la validación (7 días y al menos 2 referencias).",
      },
      {
        type: "cards",
        eyebrow: "Ficha individual",
        title: "Cada caso tendrá su propia página",
        items: [
          { id: "ficha-1", icon: "Heart", name: "Historia del beneficiario" },
          { id: "ficha-2", icon: "Target", name: "Situación actual" },
          { id: "ficha-3", icon: "CheckCircle2", name: "Necesidades identificadas" },
          { id: "ficha-4", icon: "FileCheck2", name: "Evidencia de validación" },
          { id: "ficha-5", icon: "Receipt", name: "Vales disponibles" },
          { id: "ficha-6", icon: "TrendingUp", name: "Historial de ayuda recibida" },
        ],
        note: "Importante: nunca publicamos ingresos exactos, documentos de identidad, números de WhatsApp de referencias ni historiales médicos. Esa información permanece privada y solo es accesible al personal autorizado.",
      },
    ],
  },
  {
    id: 4,
    slug: "quiero-ayudar",
    title: "Quiero ayudar",
    subtitle:
      "Convertir la intención de ayudar en una contribución real, sencilla y transparente.",
    badgeLabel: "04 · Flujo de contribución",
    categoryId: 4,
    category: "commerce",
    imageUrl: "./images/portal/help_04.jpg",
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Empezar a ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Pasos: "Seis pasos, de la elección del caso a la confirmación",
      Comisiones: "Sin descuento al beneficiario y sin recargos al donante",
      Seguimiento: "Estado consultable después de contribuir",
    },
    sortOrder: 4,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "steps",
        eyebrow: "Flujo de contribución",
        title: "Un flujo simple en seis pasos",
        items: [
          {
            id: "paso-1",
            name: "Selecciona un caso",
            description: "Explora casos verificados y elige el que quieras apoyar.",
          },
          {
            id: "paso-2",
            name: "Elige una necesidad",
            description: "Alimentación, salud, educación u otra necesidad prioritaria del caso.",
          },
          {
            id: "paso-3",
            name: "Selecciona el valor del vale",
            description: "Tú decides el monto que deseas aportar.",
          },
          {
            id: "paso-4",
            name: "Realiza el pago",
            description: "A través de un proveedor de pago habilitado.",
          },
          {
            id: "paso-5",
            name: "Recibe tu confirmación",
            description: "Confirmación inmediata de tu contribución solidaria.",
          },
          {
            id: "paso-6",
            name: "Consulta el estado",
            description: "Sigue el estado de tu contribución y el canje del vale.",
          },
        ],
      },
      {
        type: "stats",
        eyebrow: "Claridad total",
        title: "¿A dónde va tu aporte?",
        items: [
          { id: "costo-beneficiario", label: "Beneficiario", value: "100% del vale, sin descuentos" },
          { id: "costo-comercio", label: "Comercio aliado", value: "Recibe el importe del bien o servicio" },
          { id: "costo-comisiones", label: "Comisiones y costos", value: "Los asume la iniciativa" },
          { id: "costo-donante", label: "Donante", value: "Sin recargos sorpresa" },
        ],
        note: "Mostramos con claridad las comisiones, el importe que recibe el comercio y quién asume cada costo.",
      },
    ],
  },
  {
    id: 5,
    slug: "como-funciona",
    title: "¿Cómo funciona?",
    subtitle:
      "El recorrido completo de la ayuda, desde el registro del beneficiario hasta la medición del impacto.",
    badgeLabel: "05 · Modelo de funcionamiento",
    categoryId: 5,
    category: "education",
    imageUrl: "./images/portal/help_05.jpg",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Quiero ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Etapa1: "Registro del beneficiario y sus necesidades",
      Etapa2: "Verificación de 7 días con 2 referencias",
      Etapa3: "Contribución, canje y seguimiento del impacto",
    },
    sortOrder: 5,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "roadmap",
        eyebrow: "Roadmap de la ayuda",
        title: "El camino de una contribución",
        description: "Seis etapas que convierten un aporte en bienestar verificable.",
        items: [
          {
            id: "etapa-1",
            label: "01",
            name: "Registro del beneficiario",
            description: "La persona comparte información sobre su situación y sus necesidades.",
          },
          {
            id: "etapa-2",
            label: "02",
            name: "Evaluación y verificación",
            description: "Un asesor revisa el caso y realiza las comprobaciones correspondientes.",
          },
          {
            id: "etapa-3",
            label: "03",
            name: "Publicación del caso",
            description:
              "Se presenta la historia y sus necesidades sin exponer información sensible.",
          },
          {
            id: "etapa-4",
            label: "04",
            name: "Contribución solidaria",
            description: "Una persona selecciona y financia un vale digital asociado a una necesidad.",
          },
          {
            id: "etapa-5",
            label: "05",
            name: "Canje del vale",
            description:
              "El beneficiario recibe los productos o servicios en un comercio afiliado.",
          },
          {
            id: "etapa-6",
            label: "06",
            name: "Seguimiento e impacto",
            description: "Se registra la entrega y se actualiza el estado de la ayuda.",
          },
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "empresas-aliadas",
    title: "Empresas aliadas",
    subtitle:
      "Farmacias, supermercados, restaurantes, clínicas y establecimientos que quieren ser parte del impacto social.",
    badgeLabel: "06 · Red de aliados",
    categoryId: 6,
    category: "commerce",
    imageUrl: "./images/portal/help_07.jpg",
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Quiero ser empresa aliada",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Categorias: "Farmacias, supermercados, restaurantes, colegios, clínicas y refugios",
      Redencion: "Vale + documento de identidad en el establecimiento",
      Pagos: "Conciliación y liquidación según el acuerdo de alianza",
    },
    sortOrder: 6,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "cards",
        eyebrow: "Beneficios",
        title: "Por qué ser empresa aliada",
        items: [
          {
            id: "benef-ventas",
            icon: "TrendingUp",
            name: "Ventas garantizadas",
            description: "Recibe el importe de los vales canjeados en tu establecimiento.",
          },
          {
            id: "benef-trafico",
            icon: "Store",
            name: "Tráfico y visibilidad",
            description: "Forma parte de la red de comercios aliados y gana presencia en tu ciudad.",
          },
          {
            id: "benef-impacto",
            icon: "HeartHandshake",
            name: "Impacto social",
            description: "Comunica tu compromiso real con las comunidades donde operas.",
          },
          {
            id: "benef-gestion",
            icon: "Receipt",
            name: "Gestión simple",
            description: "Redención y conciliación de pagos con procesos claros.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Categorías comerciales",
        title: "Categorías que buscamos",
        items: [
          {
            id: "cat-farmacias",
            name: "Farmacias",
            description: "Medicamentos y productos de salud.",
            imageUrl: "./images/portal/help_03.jpg",
          },
          {
            id: "cat-supermercados",
            name: "Supermercados",
            description: "Alimentación y productos de primera necesidad.",
            imageUrl: "./images/portal/help_11.jpg",
          },
          {
            id: "cat-restaurantes",
            name: "Restaurantes",
            description: "Almuerzos y comidas.",
            imageUrl: "./images/portal/help_06.jpg",
          },
          {
            id: "cat-colegios",
            name: "Centros educativos",
            description: "Útiles y gastos educativos.",
            imageUrl: "./images/portal/help_09.jpg",
          },
          {
            id: "cat-clinicas",
            name: "Clínicas",
            description: "Atención y servicios de salud.",
            imageUrl: "./images/portal/help_01.jpg",
          },
          {
            id: "cat-refugios",
            name: "Refugios y almacenes",
            description: "Necesidades básicas y vivienda.",
            imageUrl: "./images/portal/help_12.jpg",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Operación de la alianza",
        title: "Redención de vales y gestión de pagos",
        items: [
          {
            id: "aliado-registro",
            name: "Registro del establecimiento",
            description: "La empresa solicita su afiliación y valida su identidad.",
          },
          {
            id: "aliado-acuerdo",
            name: "Acuerdo de alianza",
            description: "Se definen categorías, condiciones y mecanismos de canje.",
          },
          {
            id: "aliado-redencion",
            name: "Redención del vale",
            description: "El beneficiario presenta su vale y su documento de identidad.",
          },
          {
            id: "aliado-pago",
            name: "Gestión de pagos",
            description: "La iniciativa concilia y liquida los vales redimidos según el acuerdo.",
          },
        ],
        note: "¿Quieres sumar tu establecimiento? Usa el botón «Quiero ser empresa aliada» y completa el formulario de solicitud de alianza.",
      },
    ],
  },
  {
    id: 7,
    slug: "transparencia-e-impacto",
    title: "Transparencia e impacto",
    subtitle:
      "Demostramos que la plataforma cumple lo que promete: indicadores reales, sin cifras ficticias.",
    badgeLabel: "07 · Confianza y resultados",
    categoryId: 7,
    category: "commerce",
    imageUrl: "./images/portal/help_09.jpg",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Quiero ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Indicadores: "Beneficiarios, familias, vales emitidos y canjeados",
      Informes: "Historial de contribuciones e informes de gestión",
      Auditoria: "Revisiones independientes cuando existan",
    },
    sortOrder: 7,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "stats",
        eyebrow: "Indicadores",
        title: "Lo que mediremos y publicaremos",
        items: [
          { id: "ind-beneficiarios", label: "Beneficiarios validados", value: "—" },
          { id: "ind-familias", label: "Familias apoyadas", value: "—" },
          { id: "ind-vales-emitidos", label: "Vales emitidos", value: "—" },
          { id: "ind-vales-canjeados", label: "Vales canjeados", value: "—" },
          { id: "ind-aliados", label: "Empresas aliadas", value: "—" },
          { id: "ind-recursos", label: "Recursos a bienes y servicios", value: "100%" },
        ],
        note: "No publicamos cifras ficticias para llenar el panel. Mientras el proyecto se encuentra en piloto, mostramos sus objetivos hasta contar con actividad real verificada.",
      },
      {
        type: "cards",
        eyebrow: "Rendición de cuentas",
        title: "También encontrarás",
        items: [
          { id: "transp-historial", icon: "FileCheck2", name: "Historial de contribuciones" },
          { id: "transp-informes", icon: "Receipt", name: "Informes de gestión" },
          { id: "transp-distribucion", icon: "Target", name: "Distribución de recursos" },
          { id: "transp-casos", icon: "Heart", name: "Casos de éxito" },
          { id: "transp-auditorias", icon: "ShieldCheck", name: "Auditorías o revisiones independientes" },
        ],
      },
      {
        type: "narrative",
        eyebrow: "Proyecto piloto",
        title: "Nuestro punto de partida",
        items: [
          {
            description:
              "Iniciamos en Bolivia con un piloto cuyo objetivo es validar el modelo operativo, construir confianza y medir resultados antes de escalar.",
          },
          {
            description:
              "Metas del piloto: validar los primeros casos, incorporar comercios aliados de proximidad y medir la redención efectiva de los vales emitidos.",
          },
        ],
      },
    ],
  },
  {
    id: 8,
    slug: "historias-que-transforman",
    title: "Historias que transforman",
    subtitle:
      "Detrás de cada vale hay una historia. Estas son las personas que tu ayuda puede acompañar.",
    badgeLabel: "08 · Historias y testimonios",
    categoryId: 8,
    category: "health",
    imageUrl: "./images/portal/help_11.jpg",
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Quiero ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Formato: "Fotografías, testimonios, vídeos cortos y relatos",
      Consentimiento: "Publicación solo con consentimiento explícito",
      Anonimato: "Posibilidad de participar de forma anónima",
    },
    sortOrder: 8,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "cards",
        eyebrow: "Historias de impacto",
        title: "Voces que muestran el cambio",
        items: [
          {
            id: "historia-1",
            name: "«Volví a comer todos los días»",
            label: "Adulto mayor · La Paz",
            description:
              "«El vale de comida me devolvió la tranquilidad. Ya no tengo que elegir entre comer o pagar el alquiler.»",
            imageUrl: "./images/portal/help_03.jpg",
          },
          {
            id: "historia-2",
            name: "«Mis hijos no dejaron la escuela»",
            label: "Madre de familia · El Alto",
            description:
              "«Con el apoyo pude comprar los útiles y la merienda. Mis hijos siguen estudiando.»",
            imageUrl: "./images/portal/help_08.png",
          },
          {
            id: "historia-3",
            name: "«Recuperé mi tratamiento»",
            label: "Paciente · Cochabamba",
            description:
              "«Tuve mis medicamentos completos por primera vez en meses. Sentí que no estaba solo.»",
            imageUrl: "./images/portal/help_06.jpg",
          },
        ],
        note: "Testimonios ilustrativos del formato que utilizaremos. Cada historia se publica con consentimiento explícito y la posibilidad de participar de forma anónima.",
      },
      {
        type: "cards",
        eyebrow: "Narrativa",
        title: "Cómo contamos las historias",
        items: [
          { id: "formato-fotos", icon: "Camera", name: "Fotografías documentales" },
          { id: "formato-testimonios", icon: "MessageCircle", name: "Testimonios en primera persona" },
          { id: "formato-videos", icon: "Video", name: "Vídeos cortos" },
          { id: "formato-relatos", icon: "PenLine", name: "Relatos escritos" },
        ],
      },
    ],
  },
  {
    id: 9,
    slug: "contacto-y-faq",
    title: "Contacto y preguntas frecuentes",
    subtitle:
      "Resolvemos tus dudas y te ofrecemos los canales oficiales de comunicación.",
    badgeLabel: "09 · Contacto y FAQ",
    categoryId: 9,
    category: "education",
    imageUrl: "./images/portal/help_12.jpg",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Quiero ayudar",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Correo: "Canal institucional para consultas y alianzas",
      WhatsApp: "Atención oficial para donantes y beneficiarios",
      Redes: "Instagram, Facebook y sitio web oficial",
    },
    sortOrder: 9,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
    blocks: [
      {
        type: "faq",
        eyebrow: "Preguntas frecuentes",
        title: "Tus dudas, respondidas",
        items: [
          {
            id: "faq-1",
            name: "¿Cómo sé que los beneficiarios son reales?",
            description:
              "Cada caso pasa por un proceso de validación de 7 días con al menos dos referencias cercanas verificables y la revisión de un asesor antes de publicarse.",
          },
          {
            id: "faq-2",
            name: "¿Cómo puedo ayudar desde otro país?",
            description:
              "Puedes contribuir desde cualquier lugar mediante los mecanismos de pago habilitados. La iniciativa asume los costos y comisiones para que el 100% llegue al destino.",
          },
          {
            id: "faq-3",
            name: "¿Qué pasa si un vale no se utiliza?",
            description:
              "Los vales tienen vigencia y trazabilidad. Si no se canjean en el plazo definido, el aporte se reasigna a otra necesidad verificada del mismo rubro.",
          },
          {
            id: "faq-4",
            name: "¿Cómo se seleccionan los beneficiarios?",
            description:
              "Se registran en la plataforma, se evalúa su situación socioeconómica y sus necesidades, y se validan sus referencias antes de habilitar el caso.",
          },
          {
            id: "faq-5",
            name: "¿Cómo puede mi empresa participar?",
            description:
              "Solicitando una alianza desde el formulario para establecimientos. Definimos condiciones de canje, redención y pago según tu categoría comercial.",
          },
          {
            id: "faq-6",
            name: "¿Qué sucede con mis datos personales?",
            description:
              "Tus datos se usan solo para gestionar tu contribución. La información sensible de los beneficiarios permanece privada y accesible únicamente al personal autorizado.",
          },
          {
            id: "faq-7",
            name: "¿La plataforma cobra comisiones?",
            description:
              "No descontamos al beneficiario y no aplicamos recargos sorpresa al donante. Los costos y comisiones los asume la iniciativa según su modelo financiero.",
          },
        ],
      },
      {
        type: "contact",
        eyebrow: "Canales oficiales",
        title: "Hablemos",
        items: [
          { id: "canal-mail", icon: "Mail", name: "Correo institucional", value: "contacto@ysifuerastu.org" },
          { id: "canal-whatsapp", icon: "MessageCircle", name: "WhatsApp oficial", value: "+591 000 00000" },
          { id: "canal-instagram", icon: "Instagram", name: "Instagram", value: "@ysifuerastu" },
          { id: "canal-web", icon: "Globe", name: "Sitio web", value: "ysifuerastu.org" },
        ],
        note: "Reemplaza estos datos por los canales oficiales definitivos antes de publicar.",
      },
    ],
  },
];

function normalizeProgram(raw: Record<string, unknown>): VoucherProgram {
  const fallback =
    LATAM_PILLAR_SHOWCASE_DATA.find(
      (item) => item.slug === raw?.slug || item.id === Number(raw?.id)
    ) ?? LATAM_PILLAR_SHOWCASE_DATA[0];

  const primaryCta =
    typeof raw?.primaryCta === "string"
      ? raw.primaryCta
      : typeof raw?.primary_cta === "string"
        ? raw.primary_cta
        : fallback.primaryCta;

  const secondaryCta =
    typeof raw?.secondaryCta === "string"
      ? raw.secondaryCta
      : typeof raw?.secondary_cta === "string"
        ? raw.secondary_cta
        : fallback.secondaryCta;

  return {
    ...fallback,
    ...(raw as Partial<VoucherProgram>),
    id: Number(raw?.id ?? fallback.id),
    slug: typeof raw?.slug === "string" ? raw.slug : fallback.slug,
    title: typeof raw?.title === "string" ? raw.title : fallback.title,
    subtitle: typeof raw?.subtitle === "string" ? raw.subtitle : fallback.subtitle,
    badgeLabel:
      typeof raw?.badgeLabel === "string"
        ? raw.badgeLabel
        : typeof raw?.badge_label === "string"
          ? raw.badge_label
          : fallback.badgeLabel,
    categoryId: Number(raw?.categoryId ?? raw?.category_id ?? fallback.categoryId),
    category:
      raw?.category === "health" ||
        raw?.category === "food" ||
        raw?.category === "education" ||
        raw?.category === "commerce"
        ? raw.category
        : fallback.category,
    imageUrl:
      typeof raw?.imageUrl === "string"
        ? raw.imageUrl
        : typeof raw?.image_url === "string"
          ? raw.image_url
          : fallback.imageUrl,
    mobileImageUrl:
      typeof raw?.mobileImageUrl === "string" ? raw.mobileImageUrl : null,
    theme: raw?.theme === "dark" || raw?.theme === "light" ? raw.theme : fallback.theme,
    primaryCta,
    secondaryCta,
    specs:
      raw?.specs && typeof raw.specs === "object"
        ? (raw.specs as Record<string, string>)
        : fallback.specs,
    sortOrder: Number(raw?.sortOrder ?? raw?.sort_order ?? fallback.sortOrder),
    state: typeof raw?.state === "boolean" ? raw.state : true,
    groupId: Number(raw?.groupId ?? raw?.group_id ?? fallback.groupId ?? 1),
  };
}

export async function getVoucherPrograms(): Promise<VoucherProgram[]> {
  try {
    const records = await programDbService.getAll("sortOrder", true);
    if (!records || records.length === 0) {
      return LATAM_PILLAR_SHOWCASE_DATA;
    }

    const merged = new Map<string, VoucherProgram>();
    records
      .map((item) => normalizeProgram(item as unknown as Record<string, unknown>))
      .forEach((program) => merged.set(program.slug, program));

    LATAM_PILLAR_SHOWCASE_DATA.forEach((program) => {
      if (!merged.has(program.slug)) {
        merged.set(program.slug, program);
      }
    });

    return [...merged.values()].sort((a, b) => a.sortOrder - b.sortOrder);
  } catch {
    return LATAM_PILLAR_SHOWCASE_DATA;
  }
}

export const VouchersService = {
  getVoucherPrograms,
};
