import type { InfoCardData } from './inicio-content';

export interface BreadcrumbStatItem {
  value: string | number;
  label: string;
  suffix?: string;
}

export const BREADCRUMBS_HERO = {
  title: 'Breadcrumbs',
  subtitle: 'Migas de pan: navegación clara y ubicación dentro del sitio. Información sobre uso, accesibilidad y buenas prácticas en el contexto de estructura y búsqueda.'
};

export const BREADCRUMBS_INTRO = {
  title: '¿Qué son las migas de pan?',
  description: 'Los breadcrumbs (migas de pan) son un elemento de navegación que muestra la ruta jerárquica desde la página inicial hasta la página actual. En un sitio de información como el nuestro, te permiten saber en qué sección estás y volver a niveles superiores con un solo clic, manteniendo la orientación dentro de categorías como normativa, licencias o seguridad.'
};

export const BREADCRUMBS_CARDS: InfoCardData[] = [
  {
    title: 'Ubicación en el sitio',
    description: 'Indican en qué nivel de la estructura estás (por ejemplo: Inicio > Normativa > Licencias). Especialmente útil en sitios con muchas secciones como catálogos, categorías de productos o documentación.',
    icon: 'info',
    accent: 'primary'
  },
  {
    title: 'Navegación rápida',
    description: 'Cada nivel del breadcrumb es un enlace (excepto la página actual). Puedes volver a "Inicio", "Menú" o cualquier nivel intermedio sin usar el botón atrás del navegador.',
    icon: 'certificate',
    accent: 'secondary'
  },
  {
    title: 'Accesibilidad y SEO',
    description: 'Los breadcrumbs mejoran la accesibilidad para lectores de pantalla y ayudan a los buscadores a entender la jerarquía del sitio. Se marcan con atributos como aria-label="breadcrumb" para semántica correcta.',
    icon: 'lock',
    accent: 'primary'
  },
  {
    title: 'Consistencia visual',
    description: 'En este sitio las migas de pan usan el mismo estilo que el resto de la interfaz: tonos oscuros, acento dorado y tipografía clara, alineados con el tema de armería y seguridad.',
    icon: 'shield',
    accent: 'secondary'
  }
];

export const BREADCRUMBS_TIPS = {
  title: 'Buenas prácticas',
  description: 'Recomendaciones para usar y entender los breadcrumbs en sitios de información y comercio.',
  tips: [
    'El último elemento no es enlace: representa la página actual.',
    'El orden va de lo general a lo específico (Inicio → Sección → Subsección).',
    'Mantén las etiquetas cortas y descriptivas.',
    'En móviles, los breadcrumbs suelen mostrarse colapsados o en una sola línea con separadores.'
  ]
};

export const BREADCRUMBS_STATS: BreadcrumbStatItem[] = [
  { value: '1', label: 'Nivel mínimo', suffix: '' },
  { value: 'Ruta', label: 'Jerárquica visible' },
  { value: '100%', label: 'Enlaces accesibles' }
];

/** Ejemplo de migas para mostrar en la página (label, url o null si es actual) */
export const BREADCRUMB_EXAMPLE_ITEMS: { label: string; url: string | null }[] = [
  { label: 'Inicio', url: '/' },
  { label: 'Menú', url: '/menu' },
  { label: 'Breadcrumbs', url: null }
];
