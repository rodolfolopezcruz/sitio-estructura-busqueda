import type { InfoCardData } from './inicio-content';

export interface SitemapSection {
  id: string;
  title: string;
  subtitle: string;
  accent: 'gold' | 'steel';
  links: SitemapLink[];
}

export interface SitemapLink {
  title: string;
  description: string;
  path: string;
  icon: 'home' | 'menu' | 'layers' | 'map' | 'compass' | 'search' | 'alert';
}

export const MAPA_SITIO_HERO = {
  title: 'Mapa del sitio',
  subtitle: 'Navega por toda la estructura de nuestra armería. Encuentra información sobre normativa, licencias, elementos del sitio y herramientas de búsqueda.'
};

export const MAPA_SITIO_INTRO = {
  title: 'Estructura de la web',
  subtitle: 'Este mapa te permite ver de un vistazo todas las secciones disponibles. Utilízalo para localizar información sobre venta de armas, requisitos legales y recursos del sector.'
};

export const SITEMAP_SECTIONS: SitemapSection[] = [
  {
    id: 'principal',
    title: 'Páginas principales',
    subtitle: 'Acceso rápido a las secciones más visitadas del sitio.',
    accent: 'gold',
    links: [
      { title: 'Inicio', description: 'Página principal con recursos y categorías.', path: '/', icon: 'home' },
      { title: 'Menú', description: 'Elementos del menú de navegación y su utilidad.', path: '/menu', icon: 'menu' },
      { title: 'Búsqueda', description: 'Buscar contenido por palabras clave.', path: '/busqueda', icon: 'search' }
    ]
  },
  {
    id: 'estructura',
    title: 'Estructura del sitio',
    subtitle: 'Recursos sobre organización y componentes web.',
    accent: 'steel',
    links: [
      { title: 'Elementos del sitio', description: 'Header, footer, main y demás elementos.', path: '/elementos-sitio', icon: 'layers' },
      { title: 'Breadcrumbs', description: 'Migas de pan para mejorar la ubicación.', path: '/breadcrums', icon: 'compass' }
    ]
  },
  {
    id: 'utilidades',
    title: 'Utilidades y referencia',
    subtitle: 'Mapa del sitio y manejo de errores.',
    accent: 'gold',
    links: [
      { title: 'Mapa del sitio', description: 'Esta página: índice completo del sitio.', path: '/mapa-sitio', icon: 'map' },
      { title: 'Error 404', description: 'Página para rutas no encontradas.', path: '/no-existe', icon: 'alert' }
    ]
  }
];

export const MAPA_SITIO_INFO_CARDS: InfoCardData[] = [
  {
    title: '¿Para qué sirve el mapa?',
    description: 'Facilita que usuarios y buscadores encuentren todo el contenido. Esencial para SEO y experiencia de usuario en sitios de información.',
    icon: 'info',
    accent: 'primary'
  },
  {
    title: 'Navegación clara',
    description: 'En un sitio de venta de armas y normativa, una estructura visible ayuda a localizar licencias, categorías y procedimientos de forma rápida.',
    icon: 'certificate',
    accent: 'secondary'
  },
  {
    title: 'Accesibilidad',
    description: 'Mejora la accesibilidad ofreciendo un índice alternativo para usuarios que prefieren explorar por secciones.',
    icon: 'shield',
    accent: 'primary'
  }
];
