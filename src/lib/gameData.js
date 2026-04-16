// ── ZONE DEFINITIONS ─────────────────────────────────────────
// icon: Lucide icon name
export const ZONES = [
  {
    id: 'residuos',
    label: 'Gestión de Residuos',
    iconName: 'Trash2',
    color: '#2d7a4f',
    colorLight: '#e4f2ea',
    colorMid: '#a8d5b8',
    x: 8, y: 8, w: 26, h: 20,
    description: 'Aprende a clasificar y manejar los residuos correctamente',
    pieces: ['Separar residuos', 'Reciclar', 'Reducir plásticos', 'Manejo de desechos'],
  },
  {
    id: 'energia',
    label: 'Ahorro de Energía',
    iconName: 'Zap',
    color: '#92620a',
    colorLight: '#fef3d0',
    colorMid: '#f0c878',
    x: 66, y: 6, w: 26, h: 20,
    description: 'Estrategias para reducir el consumo energético',
    pieces: ['Apagar equipos', 'Bombillas LED', 'Luz natural'],
  },
  {
    id: 'agua',
    label: 'Ahorro de Agua',
    iconName: 'Droplets',
    color: '#1a5f8a',
    colorLight: '#ddeef8',
    colorMid: '#8ec4e0',
    x: 68, y: 58, w: 26, h: 20,
    description: 'Cuida el recurso hídrico en tu lugar de trabajo',
    pieces: ['Cerrar llaves', 'Reparar fugas', 'Reutilizar agua'],
  },
  {
    id: 'sst',
    label: 'Seguridad SST',
    iconName: 'HardHat',
    color: '#8b1a1a',
    colorLight: '#fde8e8',
    colorMid: '#e8a0a0',
    x: 6, y: 62, w: 26, h: 20,
    description: 'Seguridad y salud en el trabajo — tu vida primero',
    pieces: ['Reporte de riesgos', 'Uso de EPP', 'Prevenir accidentes', 'Ergonomía'],
  },
  {
    id: 'sostenibilidad',
    label: 'Sostenibilidad',
    iconName: 'Leaf',
    color: '#4a3080',
    colorLight: '#ede8f8',
    colorMid: '#b8a8e0',
    x: 6, y: 35, w: 26, h: 20,
    description: 'Movilidad sostenible y consumo responsable',
    pieces: ['Movilidad sostenible', 'Consumo responsable', 'Protección ambiental'],
  },
  {
    id: 'bienestar',
    label: 'Bienestar Laboral',
    iconName: 'HeartPulse',
    color: '#b04010',
    colorLight: '#fdeee8',
    colorMid: '#e8b090',
    x: 66, y: 34, w: 26, h: 20,
    description: 'Cuida tu salud física y mental en el trabajo',
    pieces: ['Autocuidado', 'Alimentación', 'Salud mental', 'Pausas activas'],
  },
]

// ── AVATARS — SVG siluetas minimalistas ───────────────────────
// Each returns an SVG string; rendered inline
export const AVATAR_COLORS = [
  '#2d7a4f','#1a5f8a','#8b1a1a','#4a3080',
  '#b04010','#92620a','#1a6b6b','#5a1a6b'
]

export const AVATAR_SHAPES = [
  // 0 — Explorer (mochila)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="10" r="7" fill="currentColor"/>
    <path d="M10 38 Q10 22 20 22 Q30 22 30 38" fill="currentColor"/>
    <rect x="14" y="23" width="12" height="10" rx="3" fill="white" opacity=".25"/>
    <line x1="20" y1="23" x2="20" y2="33" stroke="white" stroke-width="1.5" opacity=".3"/>
  </svg>`,
  // 1 — Worker (casco)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="12" r="6" fill="currentColor"/>
    <path d="M11 13 Q11 5 20 5 Q29 5 29 13" fill="currentColor" opacity=".8"/>
    <rect x="9" y="12" width="22" height="3" rx="1.5" fill="currentColor"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
  </svg>`,
  // 2 — Scientist (gafas)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="11" r="7" fill="currentColor"/>
    <path d="M13 10 Q13 8 16 8 Q19 8 19 10" stroke="white" stroke-width="1.5" fill="none" opacity=".6"/>
    <path d="M21 10 Q21 8 24 8 Q27 8 27 10" stroke="white" stroke-width="1.5" fill="none" opacity=".6"/>
    <line x1="19" y1="9" x2="21" y2="9" stroke="white" stroke-width="1" opacity=".6"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
    <rect x="16" y="24" width="8" height="10" rx="2" fill="white" opacity=".2"/>
  </svg>`,
  // 3 — Teacher (libro)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="11" r="7" fill="currentColor"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
    <rect x="13" y="25" width="14" height="10" rx="2" fill="white" opacity=".25"/>
    <line x1="20" y1="25" x2="20" y2="35" stroke="currentColor" stroke-width="1" opacity=".4"/>
  </svg>`,
  // 4 — Engineer (llave)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="11" r="7" fill="currentColor"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
    <path d="M25 28 L30 23 L32 25 L27 30" stroke="white" stroke-width="2" fill="none" opacity=".35"/>
  </svg>`,
  // 5 — Farmer (sombrero)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="12" r="6" fill="currentColor"/>
    <ellipse cx="20" cy="7" rx="11" ry="3.5" fill="currentColor" opacity=".85"/>
    <rect x="14" y="4" width="12" height="5" rx="2" fill="currentColor"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
  </svg>`,
  // 6 — Doctor (cruz)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="11" r="7" fill="currentColor"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
    <rect x="17" y="25" width="6" height="10" rx="1" fill="white" opacity=".25"/>
    <rect x="14" y="28" width="12" height="4" rx="1" fill="white" opacity=".25"/>
  </svg>`,
  // 7 — Artist (boina)
  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="12" r="6" fill="currentColor"/>
    <ellipse cx="20" cy="7" rx="8" ry="4" fill="currentColor" opacity=".9"/>
    <circle cx="26" cy="6" r="2" fill="white" opacity=".5"/>
    <path d="M10 38 Q10 23 20 23 Q30 23 30 38" fill="currentColor"/>
  </svg>`,
]

// ── MINIGAMES ────────────────────────────────────────────────
export const MINIGAMES = {
  residuos: [
    {
      type: 'sort',
      title: 'Clasifica los residuos',
      instruction: 'Toca un elemento, luego el contenedor donde va',
      items: [
        { id: 'botella', label: 'Botella plástica', correct: 'reciclable' },
        { id: 'cascara', label: 'Cáscara de banana', correct: 'organico' },
        { id: 'pila',    label: 'Pila usada',        correct: 'peligroso' },
        { id: 'papel',   label: 'Papel de oficina',  correct: 'reciclable' },
        { id: 'resto',   label: 'Restos de comida',  correct: 'organico' },
        { id: 'quimico', label: 'Frasco de químico', correct: 'peligroso' },
      ],
      bins: [
        { id: 'reciclable', label: 'Reciclable', icon: 'Recycle',     color: '#1a5f8a' },
        { id: 'organico',   label: 'Orgánico',   icon: 'Leaf',        color: '#2d7a4f' },
        { id: 'peligroso',  label: 'Peligroso',  icon: 'AlertTriangle',color: '#8b1a1a' },
      ],
    },
    {
      type: 'quiz',
      question: '¿Qué significan las "3R" en gestión de residuos?',
      opts: ['Reducir, Reutilizar, Reciclar','Rechazar, Rotar, Recolectar','Reparar, Rotar, Reciclar','Reemplazar, Remover, Recoger'],
      ans: 0,
    },
    {
      type: 'quiz',
      question: '¿Cuánto tiempo tarda en degradarse una bolsa plástica convencional?',
      opts: ['1-2 años','10-20 años','100-500 años','Se degrada en semanas'],
      ans: 2,
    },
  ],
  energia: [
    {
      type: 'order',
      title: 'Ordena por impacto',
      instruction: 'De mayor a menor ahorro de energía',
      items: [
        { id: 'a', label: 'Cambiar a bombillas LED' },
        { id: 'b', label: 'Desconectar equipos en standby' },
        { id: 'c', label: 'Aprovechar la luz natural' },
        { id: 'd', label: 'Reducir impresiones' },
      ],
      correct: ['a', 'c', 'b', 'd'],
    },
    {
      type: 'quiz',
      question: 'Las bombillas LED consumen hasta ___% menos que las incandescentes.',
      opts: ['20%','40%','60%','80%'],
      ans: 3,
    },
    {
      type: 'quiz',
      question: '¿Cuál NO contribuye al ahorro de energía?',
      opts: ['Apagar luces al salir','Usar sello Energy Star','Desconectar cargadores','Dejar el PC encendido toda la noche'],
      ans: 3,
    },
  ],
  agua: [
    {
      type: 'quiz',
      question: 'Una llave que gotea puede desperdiciar hasta ___ litros al día.',
      opts: ['5 L','15 L','30 L','80 L'],
      ans: 2,
    },
    {
      type: 'quiz',
      question: '¿Cuál es la mejor práctica al lavarse las manos?',
      opts: ['Dejar el grifo abierto','Cerrar el grifo mientras te enjabonas','Usar agua caliente siempre','Lavarse con agua embotellada'],
      ans: 1,
    },
    {
      type: 'match',
      title: 'Empareja',
      instruction: 'Toca izquierda, luego su par de la derecha',
      pairs: [
        { left: 'Grifo goteando',       right: 'Reparar la fuga' },
        { left: 'Ducha muy larga',       right: 'Limitar a 5 minutos' },
        { left: 'Agua de lluvia',        right: 'Reutilizar para regar' },
        { left: 'Agua industrial usada', right: 'Tratarla y reutilizar' },
      ],
    },
  ],
  sst: [
    {
      type: 'quiz',
      question: '¿Cuál es el primer paso para prevenir un accidente laboral?',
      opts: ['Atender al herido','Llamar a emergencias','Identificar los riesgos existentes','Cerrar el área'],
      ans: 2,
    },
    {
      type: 'sort',
      title: 'Clasifica el EPP',
      instruction: 'Toca un elemento, luego la parte del cuerpo que protege',
      items: [
        { id: 'casco',   label: 'Casco',              correct: 'cabeza' },
        { id: 'gafas',   label: 'Gafas de seguridad', correct: 'ojos' },
        { id: 'guantes', label: 'Guantes',             correct: 'manos' },
        { id: 'botas',   label: 'Botas de protección', correct: 'pies' },
      ],
      bins: [
        { id: 'cabeza', label: 'Cabeza', icon: 'HardHat',    color: '#92620a' },
        { id: 'ojos',   label: 'Ojos',   icon: 'Eye',        color: '#1a5f8a' },
        { id: 'manos',  label: 'Manos',  icon: 'Hand',       color: '#2d7a4f' },
        { id: 'pies',   label: 'Pies',   icon: 'Footprints', color: '#4a3080' },
      ],
    },
    {
      type: 'quiz',
      question: 'EPP significa:',
      opts: ['Equipo de Primeros Pasos','Elementos de Prevención Primaria','Equipo de Protección Personal','Equipamiento para Procesos Productivos'],
      ans: 2,
    },
  ],
  sostenibilidad: [
    {
      type: 'quiz',
      question: '¿Qué medio de transporte tiene menor huella de carbono?',
      opts: ['Automóvil particular','Avión privado','Bicicleta','Moto a gasolina'],
      ans: 2,
    },
    {
      type: 'match',
      title: 'Empareja',
      instruction: 'Toca izquierda, luego su par de la derecha',
      pairs: [
        { left: 'Usar bicicleta',      right: 'Reduce emisiones CO₂' },
        { left: 'Bolsas reutilizables',right: 'Menos plástico en océanos' },
        { left: 'Reforestación',        right: 'Captura de carbono' },
        { left: 'Productos locales',    right: 'Menos transporte' },
      ],
    },
    {
      type: 'quiz',
      question: '¿Cuánto tarda en degradarse una bolsa plástica?',
      opts: ['1-2 años','10-20 años','100-500 años','Se degrada en semanas'],
      ans: 2,
    },
  ],
  bienestar: [
    {
      type: 'quiz',
      question: '¿Cuál es un hábito saludable en el trabajo?',
      opts: ['Saltarse el almuerzo','Hacer pausas activas regulares','Tomar café en exceso','Ignorar el estrés'],
      ans: 1,
    },
    {
      type: 'order',
      title: 'Ordena la rutina',
      instruction: 'De mayor a menor impacto en el bienestar',
      items: [
        { id: 'a', label: 'Pausa activa cada hora' },
        { id: 'b', label: 'Alimentación balanceada' },
        { id: 'c', label: 'Dormir 7-8 horas' },
        { id: 'd', label: 'Comunicar el estrés' },
      ],
      correct: ['c', 'b', 'a', 'd'],
    },
    {
      type: 'quiz',
      question: '¿Qué es el síndrome de burnout?',
      opts: ['Una enfermedad infecciosa','Agotamiento por estrés laboral crónico','Una lesión muscular','Una condición de la columna'],
      ans: 1,
    },
  ],
}