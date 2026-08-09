import { Zone, Stand, BusinessCategory } from '../types';

export const ZONES: Zone[] = [
  {
    id: 'zona-a',
    name: 'Zona A: Fachada Av. Brasil',
    code: 'A',
    description: 'Frente directo a la Av. Brasil 542. Máxima visibilidad peatonal y vehicular, constante flujo frente al Hospital del Niño.',
    color: '#059669', // Emerald green
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80',
    badgeText: 'text-emerald-800 dark:text-emerald-300 border-emerald-300',
    recommendedRubros: ['Moda y Calzado', 'Tecnología y Celulares', 'Belleza y Barbería'],
    trafficLevel: 'Muy Alto',
  },
  {
    id: 'zona-b',
    name: 'Zona B: Bulevar Peatonal Principal',
    code: 'B',
    description: 'Eje central con alto tránsito constante de clientes que recorren la plaza desde la Av. Brasil hacia el interior.',
    color: '#0284c7', // Sky blue
    badgeBg: 'bg-sky-100 dark:bg-sky-950/80',
    badgeText: 'text-sky-800 dark:text-sky-300 border-sky-300',
    recommendedRubros: ['Moda y Calzado', 'Accesorios y Regalos', 'Tecnología y Celulares'],
    trafficLevel: 'Muy Alto',
  },
  {
    id: 'zona-c',
    name: 'Zona C: Galería Comercial & Servicios',
    code: 'C',
    description: 'Ubicación estratégica cerca de servicios generales, bancos de atención rápida, impresiones y telefonía.',
    color: '#6366f1', // Indigo
    badgeBg: 'bg-indigo-100 dark:bg-indigo-950/80',
    badgeText: 'text-indigo-800 dark:text-indigo-300 border-indigo-300',
    recommendedRubros: ['Servicios y Impresiones', 'Tecnología y Celulares', 'Belleza y Barbería'],
    trafficLevel: 'Alto',
  },
  {
    id: 'zona-d',
    name: 'Zona D: Plaza Gastronómica & Food Court',
    code: 'D',
    description: 'Equipados con punto de agua, desagüe y alta potencia eléctrica. Diseñados para gastronomía, juguerías y cafés.',
    color: '#d97706', // Amber/Orange
    badgeBg: 'bg-amber-100 dark:bg-amber-950/80',
    badgeText: 'text-amber-800 dark:text-amber-300 border-amber-300',
    recommendedRubros: ['Gastronomía y Snacks'],
    trafficLevel: 'Muy Alto',
  },
  {
    id: 'zona-e',
    name: 'Zona E: Islas Centrales (Visibilidad 360°)',
    code: 'E',
    description: 'Módulos tipo isla ubicados en intersecciones clave. Excelente exposición visual desde todos los ángulos.',
    color: '#8b5cf6', // Purple
    badgeBg: 'bg-purple-100 dark:bg-purple-950/80',
    badgeText: 'text-purple-800 dark:text-purple-300 border-purple-300',
    recommendedRubros: ['Accesorios y Regalos', 'Tecnología y Celulares', 'Gastronomía y Snacks'],
    trafficLevel: 'Alto',
  },
];

export const PROJECT_INFO = {
  name: 'Eco Lima Plaza',
  slogan: 'El nuevo centro comercial y gastronómico en el corazón de Lima',
  address: 'Av. Brasil 542, Breña / Lima Cercado, Lima - Perú',
  reference: 'A 1 cuadra del Hospital del Niño y 1/2 cuadra del Colegio Salesiano Don Bosco / Parroquia María Auxiliadora',
  totalAreaM2: 3000,
  investmentUSD: 200000,
  totalStands: 100,
  basePriceUSD: 500,
  whatsappNumber: '51987654321', // Configurable contact phone
  whatsappDisplay: '+51 987 654 321',
  emailContact: 'alquileres@ecolimaplaza.pe',
  officeHours: 'Lunes a Sábado: 8:00 AM - 8:00 PM',
  highlights: [
    'Terreno de 3,000 m² con $200,000 USD de inversión en infraestructura moderna.',
    'Ubicación estratégica en Av. Brasil 542 de altísimo tránsito peatonal y vehicular.',
    'A 1 cuadra del Hospital del Niño (más de 40,000 personas de flujo diario).',
    'Seguridad 24/7 con sistema CCTV, fibra óptica y grupo electrógeno.',
    'Patio de comidas con trampa de grasa y puntos de agua autorizados.',
    'Estudio comercial de flujo asegurado y publicidad conjunta del centro comercial.',
  ],
};

// Seed function to generate 100 realistic stands
const categoriesList: BusinessCategory[] = [
  'Moda y Calzado',
  'Tecnología y Celulares',
  'Gastronomía y Snacks',
  'Belleza y Barbería',
  'Servicios y Impresiones',
  'Accesorios y Regalos',
  'General',
];

// Helper to determine initial status for realistic demo distribution
// Stands 1-15: Zone A, 16-45: Zone B, 46-70: Zone C, 71-88: Zone D, 89-100: Zone E
export const INITIAL_STANDS: Stand[] = Array.from({ length: 100 }, (_, i) => {
  const number = i + 1;
  let zoneId: Zone['id'] = 'zona-b';
  let prefix = 'B';
  let category: BusinessCategory = 'Moda y Calzado';
  let areaM2 = 9;
  let widthM = 3;
  let depthM = 3;
  let hasWater = false;
  let hasAvenueView = false;
  let isCorner = number % 7 === 0 || number % 10 === 0;

  if (number <= 15) {
    zoneId = 'zona-a';
    prefix = 'A';
    category = number % 2 === 0 ? 'Tecnología y Celulares' : 'Moda y Calzado';
    areaM2 = isCorner ? 12 : 10;
    widthM = 3.5;
    depthM = areaM2 / widthM;
    hasAvenueView = true;
  } else if (number <= 45) {
    zoneId = 'zona-b';
    prefix = 'B';
    const cats: BusinessCategory[] = ['Moda y Calzado', 'Accesorios y Regalos', 'Belleza y Barbería'];
    category = cats[number % cats.length];
    areaM2 = isCorner ? 10 : 9;
    widthM = 3;
    depthM = 3;
  } else if (number <= 70) {
    zoneId = 'zona-c';
    prefix = 'C';
    const cats: BusinessCategory[] = ['Servicios y Impresiones', 'Tecnología y Celulares', 'General'];
    category = cats[number % cats.length];
    areaM2 = 9;
    widthM = 3;
    depthM = 3;
  } else if (number <= 88) {
    zoneId = 'zona-d';
    prefix = 'D';
    category = 'Gastronomía y Snacks';
    areaM2 = isCorner ? 15 : 12;
    widthM = 4;
    depthM = areaM2 / widthM;
    hasWater = true;
  } else {
    zoneId = 'zona-e';
    prefix = 'E';
    category = number % 2 === 0 ? 'Accesorios y Regalos' : 'Tecnología y Celulares';
    areaM2 = 8;
    widthM = 2.8;
    depthM = 2.85;
    isCorner = true; // Islands are 360 exposure
  }

  // Distribution of statuses: ~65 available, ~20 reserved, ~15 occupied
  let status: Stand['status'] = 'available';
  if ([3, 8, 14, 22, 29, 35, 41, 52, 60, 68, 73, 80, 88, 94, 99].includes(number)) {
    status = 'occupied';
  } else if ([5, 11, 19, 27, 33, 48, 55, 63, 76, 82, 85, 91, 96, 100].includes(number)) {
    status = 'reserved';
  }

  const codeStr = `${prefix}-${number < 10 ? '0' + number : number}`;

  return {
    id: codeStr,
    number,
    zoneId,
    status,
    areaM2: Number(areaM2.toFixed(1)),
    widthM: Number(widthM.toFixed(1)),
    depthM: Number(depthM.toFixed(1)),
    priceUSD: 500, // Uniform base monthly price
    isCorner,
    hasWaterPoint: hasWater || zoneId === 'zona-d',
    hasHighPower: zoneId === 'zona-d' || isCorner || hasAvenueView,
    hasAvenueView,
    recommendedCategory: category,
    floor: 1,
    description: `Stand comercial N° ${number} en ${ZONES.find(z => z.id === zoneId)?.name}. Cuenta con mampara de vidrio templado, punto eléctrico independiente, luminarias LED y conexión a fibra óptica.`,
  };
});
