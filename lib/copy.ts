// Central copy source — LUCIFER Eterna Juventud. Editorial voice.
export const brand = {
  name: "LUCIFER",
  tagline: "Eterna Juventud",
  city: "Medellín, Colombia",
  phone: "+57 313 4135587",
  whatsapp: "573134135587",
  email: "lucifereternajuventud@gmail.com",
  instagram: "casallas.angel",
  instagramUrl: "https://instagram.com/casallas.angel",
} as const;

export const autor = {
  eyebrow: "El creador de la práctica",
  headline: "Ángel Casallas",
  role: "Medicina forense · Excampeón de artes marciales · Modelo · Actor",
  body: [
    "Un cuerpo construido — y una biología conocida — a lo largo de décadas de práctica.",
    "LUCIFER no es una tendencia. Es la síntesis de una vida dedicada a comprender por qué el cuerpo humano se degrada, y cómo revertirlo sin artificios.",
    "Cada práctica se enseña de forma directa, personal y silenciosa. Un cupo se abre sólo cuando otro se cierra.",
  ],
  instagramHandle: "@casallas.angel",
  instagramCta: "Sigue la práctica en Instagram",
} as const;

export const nav = [
  { label: "Manifiesto", href: "#manifiesto" },
  { label: "Práctica", href: "#practica" },
  { label: "Alimentación", href: "#alimentacion" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Inversión", href: "#inversion" },
] as const;

export const hero = {
  eyebrow: "Una práctica única y secreta",
  headline: "La máxima\nexpresión de\ntu belleza",
  sub: "Física y mental.",
  cta: "Inicia el ritual",
  ctaSecondary: "Descubre la práctica",
} as const;

export const manifiesto = {
  eyebrow: "Manifiesto",
  headline: "Logra el más óptimo desempeño de tus funciones biológicas.",
  body: [
    "Verte increíblemente bien, con un peso ideal y con ciertos atributos definidos por encima de la medida estándar — sin suplementos, esteroides ni cirugías.",
    "Creado por un profesional de la medicina forense, excampeón de artes marciales, modelo profesional, actor y experto en la construcción de cuerpos estéticamente admirables.",
    "Tus órganos y tu mente te darán la evidencia de lo que estás leyendo. Tú serás tu propio testigo, revisando el progreso continuamente.",
  ],
  signature: "— Una práctica adictiva",
} as const;

export const pilares = [
  {
    n: "I",
    title: "Preparación Física",
    subtitle: "Ser dios en la tierra",
    body:
      "La aplicación de un conjunto de ejercicios asesorados por un experto del deporte que pulirán tu cuerpo, dándole la máxima estética. Lo más perfecto, armónico y simétrico de ti.",
    tag: "Sin suplementos · Sin esteroides · Sin cirugías",
    asset: "/assets/body-sculpture.webp",
    ornament: "⚔",
  },
  {
    n: "II",
    title: "Alimentación para Dioses",
    subtitle: "La fórmula mágica",
    body:
      "Construcción de un cuerpo fuerte, atlético y sano. Limpiaremos tu organismo para optimizar tus capacidades — podrás comer y beber tus pecados, logrando un equilibrio para tu progreso corporal.",
    tag: "Gastronomía orgánica · Ingredientes locales · Menú semanal",
    asset: "/assets/food-seafood.webp",
    ornament: "♁",
  },
  {
    n: "III",
    title: "Rutinas Hedonistas",
    subtitle: "Plenitud como un orgasmo",
    body:
      "Una línea de ejercicios enfocados en tu evolución física y mental, manteniendo un estado de plenitud tan profundo contigo mismo como el que experimentas en tus momentos más íntimos.",
    tag: "Práctica corporal · Placer consciente · Estado expandido",
    asset: "/assets/ritual-atmosphere.webp",
    ornament: "☉",
  },
] as const;

export const beneficios = [
  { title: "Equilibrio hormonal", desc: "Tu química interior en su punto justo." },
  { title: "Reducción dramática de grasa", desc: "El cuerpo revela su forma verdadera." },
  { title: "Incremento de la líbido", desc: "El deseo como energía primaria." },
  { title: "Máxima energía", desc: "Vitalidad sostenida a lo largo del día." },
  { title: "Rejuvenecimiento", desc: "La biología se recalibra al origen." },
] as const;

export const mealTiers = [
  {
    label: "1 día",
    days: "5 comidas",
    priceUSD: 60,
    priceCOP: "276.000",
    perks: ["Prueba la experiencia", "Ingredientes premium", "Entrega en Medellín"],
    highlight: false,
  },
  {
    label: "1 semana",
    days: "25 comidas · 5 días",
    priceUSD: 250,
    priceCOP: "1.187.500",
    perks: ["Ahorro del 17%", "Menú semanal variado", "5 comidas / día"],
    highlight: true,
  },
  {
    label: "1 mes",
    days: "100 comidas",
    priceUSD: 900,
    priceCOP: "4.140.000",
    perks: ["Ahorro del 25%", "Continuidad óptima", "Rotación de menú"],
    highlight: false,
  },
] as const;

export const menuHighlights = [
  { name: "Detox Smoothie", type: "Vegano", moment: "Ritual matutino" },
  { name: "Wrap Mediterráneo", type: "Pescados & Mariscos", moment: "Mediodía" },
  { name: "Arroz de Mariscos Picante", type: "Pescados & Mariscos", moment: "Plato fuerte" },
  { name: "Pasta con Vegetales en Salsa de Ostras", type: "Pescados & Mariscos", moment: "Cena ligera" },
  { name: "Arroz Basmati con Lentejas", type: "Vegano", moment: "Nutrición profunda" },
  { name: "Wrap de Falafel", type: "Vegano", moment: "Almuerzo" },
  { name: "Puré de Plátano con Queso de Almendras", type: "Vegano", moment: "Reconforte nocturno" },
  { name: "Smoothie de Frutos Amarillos", type: "Vegano", moment: "Energía media tarde" },
  { name: "Wrap Griego", type: "Pescados & Mariscos", moment: "Ritual del atardecer" },
] as const;

export const inversion = {
  eyebrow: "Inversión",
  headline: "Tres meses. Una transformación irreversible.",
  packagePrice: "3.000.000",
  packagePriceUSD: "750",
  packageDuration: "3 meses",
  months: [
    {
      n: "Mes 01",
      title: "Iniciación a la práctica",
      subtitle: "Limpieza corporal y mental",
      priceCOP: "$300K – $500K",
    },
    {
      n: "Mes 02",
      title: "Reconocimiento de tu belleza",
      subtitle: "Física y mental",
      priceCOP: "$1.0M – $1.2M",
    },
    {
      n: "Mes 03",
      title: "Fortalecimiento de la práctica",
      subtitle: "Como estilo de vida",
      priceCOP: "$450K",
    },
  ],
  continuidad: "Meses siguientes a discreción — la práctica ya es tuya.",
} as const;

export const contacto = {
  eyebrow: "Inicia ahora",
  headline: "El acceso es privado.",
  body:
    "Escríbenos directamente. Cada práctica se ajusta al cuerpo, la biología y las metas del practicante. Un cupo se abre sólo cuando otro se cierra.",
  ctaWhatsApp: "Escribir por WhatsApp",
  ctaEmail: "Enviar un correo",
} as const;
