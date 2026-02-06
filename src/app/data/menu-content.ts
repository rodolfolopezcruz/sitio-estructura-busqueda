/**
 * Contenido dinámico para la página Menú - Tema Armería
 */

export interface MenuItemData {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: 'home' | 'list' | 'grid' | 'map' | 'compass';
  accent: 'gold' | 'steel' | 'danger';
  features: string[];
}

export interface MenuSectionData {
  id: string;
  title: string;
  description: string;
  tips: string[];
}

export const MENU_HERO = {
  title: 'Menú de Navegación',
  subtitle: 'Descubre los elementos principales del menú web y cómo te ayudan a acceder a la información sobre normativa, licencias, categorías de armas y recursos del sector armamentístico.'
};

export const MENU_ITEMS: MenuItemData[] = [
  {
    id: 'inicio',
    title: 'Inicio',
    description: 'Página principal del sitio. Desde aquí accedes al panorama general de normativa, licencias y buenas prácticas de seguridad en el sector de armerías.',
    path: '/',
    icon: 'home',
    accent: 'gold',
    features: ['Resumen ejecutivo', 'Recursos principales', 'Categorías de armas', 'Enlaces rápidos']
  },
  {
    id: 'menu',
    title: 'Menú',
    description: 'Esta sección te guía por los elementos del menú de navegación. Como en una armería bien organizada, cada sección tiene su propósito específico.',
    path: '/menu',
    icon: 'list',
    accent: 'steel',
    features: ['Estructura clara', 'Acceso directo', 'Información contextual', 'Rutas definidas']
  },
  {
    id: 'elementos',
    title: 'Elementos del sitio',
    description: 'Conoce los componentes que estructuran un sitio web: header, footer, contenido principal. Fundamentos para comprender la arquitectura de la información.',
    path: '/elementos',
    icon: 'grid',
    accent: 'gold',
    features: ['Header y navegación', 'Contenido principal', 'Footer', 'Layout responsivo']
  },
  {
    id: 'mapa-sitio',
    title: 'Mapa del sitio',
    description: 'Vista panorámica de todas las secciones y páginas. Equivalente a un plano de armería: sabes exactamente dónde encontrar cada tipo de información.',
    path: '/mapa-sitio',
    icon: 'map',
    accent: 'steel',
    features: ['Índice completo', 'Jerarquía visual', 'Rutas alternativas', 'SEO y accesibilidad']
  },
  {
    id: 'breadcrumbs',
    title: 'Breadcrumbs',
    description: 'Las migas de pan muestran tu ubicación actual en el sitio. Esencial para no perderte en sitios con mucha información, como catálogos o normativas.',
    path: '/breadcrums',
    icon: 'compass',
    accent: 'danger',
    features: ['Ubicación actual', 'Navegación jerárquica', 'Retroceso rápido', 'Mejora UX']
  }
];

export const MENU_SECTIONS: MenuSectionData[] = [
  {
    id: 'importancia',
    title: '¿Por qué es importante un buen menú?',
    description: 'En un sitio de información especializada, la navegación clara es clave. Los usuarios deben encontrar rápidamente normativa, requisitos legales o información técnica.',
    tips: [
      'Mantén el menú visible y accesible en todo momento',
      'Usa etiquetas claras y descriptivas',
      'Agrupa secciones relacionadas de forma lógica',
      'Incluye búsqueda para acceso directo'
    ]
  },
  {
    id: 'mejores-practicas',
    title: 'Mejores prácticas',
    description: 'Un menú bien diseñado mejora la experiencia del usuario y facilita el cumplimiento de requisitos de accesibilidad y usabilidad.',
    tips: [
      'Máximo 7-9 ítems principales en el menú',
      'Orden según importancia o flujo de uso',
      'Indicador visual de la sección activa',
      'Responsive: menú adaptado a móviles'
    ]
  }
];

export const MENU_STATS = [
  { value: 5, label: 'Secciones principales', suffix: '' },
  { value: 100, label: 'Accesibilidad', suffix: '%' },
  { value: '24/7', label: 'Disponibilidad', suffix: '' }
];
