export interface ElementoSitioData {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: 'header' | 'footer' | 'main' | 'nav' | 'aside' | 'article' | 'section';
  accent: 'primary' | 'secondary' | 'danger';
  aplicacionArmeria: string[];
}

export interface SeccionElemento {
  id: string;
  titulo: string;
  subtitulo: string;
  elementos: ElementoSitioData[];
}

export const ELEMENTOS_HERO = {
  title: 'Elementos del Sitio Web',
  subtitle: 'Conoce la estructura semántica que compone un sitio web de información especializada en armería. Cada elemento cumple una función específica para mejorar la navegación, accesibilidad y organización del contenido.'
};

export const ELEMENTOS_SITIO: SeccionElemento[] = [
  {
    id: 'estructura-principal',
    titulo: 'Estructura Principal',
    subtitulo: 'Los bloques fundamentales que definen la organización visual y lógica del sitio',
    elementos: [
      {
        id: 'header',
        tag: '<header>',
        title: 'Cabecera',
        description: 'Contiene el encabezado del sitio: logo, nombre de la armería, menú de navegación principal y elementos de identidad. Es el primer punto de contacto visual con el usuario.',
        icon: 'header',
        accent: 'primary',
        aplicacionArmeria: [
          'Logo e identidad de la armería',
          'Menú de navegación (Inicio, Menú, Mapa del sitio)',
          'Barra de búsqueda para encontrar información',
          'Información de contacto o acceso rápido'
        ]
      },
      {
        id: 'main',
        tag: '<main>',
        title: 'Contenido Principal',
        description: 'Alberga el contenido central de cada página. En un sitio de armería incluye información sobre normativa, licencias, categorías de armas y recursos informativos.',
        icon: 'main',
        accent: 'primary',
        aplicacionArmeria: [
          'Artículos sobre normativa y licencias',
          'Catálogos informativos por categoría',
          'Guías de seguridad y procedimientos',
          'Contenido único de cada sección'
        ]
      },
      {
        id: 'footer',
        tag: '<footer>',
        title: 'Pie de Página',
        description: 'Zona inferior que contiene información complementaria: enlaces legales, avisos, copyright y navegación secundaria. Mantiene coherencia en todo el sitio.',
        icon: 'footer',
        accent: 'secondary',
        aplicacionArmeria: [
          'Avisos legales y normativa aplicable',
          'Enlaces a páginas importantes',
          'Información de contacto',
          'Copyright y créditos del sitio'
        ]
      }
    ]
  },
  {
    id: 'navegacion-contenido',
    titulo: 'Navegación y Contenido',
    subtitulo: 'Elementos que facilitan el desplazamiento y la organización del contenido',
    elementos: [
      {
        id: 'nav',
        tag: '<nav>',
        title: 'Navegación',
        description: 'Agrupa enlaces de navegación principales. Puede existir varias veces en la página (menú superior, menú lateral, breadcrumbs) para facilitar el acceso a las secciones.',
        icon: 'nav',
        accent: 'secondary',
        aplicacionArmeria: [
          'Menú principal de secciones',
          'Breadcrumbs (migas de pan)',
          'Enlaces de categorías de armas',
          'Navegación contextual por página'
        ]
      },
      {
        id: 'aside',
        tag: '<aside>',
        title: 'Contenido Complementario',
        description: 'Información relacionada pero secundaria: barras laterales, widgets, enlaces relacionados o contenido tangencial que complementa el principal.',
        icon: 'aside',
        accent: 'secondary',
        aplicacionArmeria: [
          'Categorías de armas relacionadas',
          'Artículos más consultados',
          'Normativa relacionada',
          'Accesos rápidos por tema'
        ]
      },
      {
        id: 'article',
        tag: '<article>',
        title: 'Artículo',
        description: 'Unidad de contenido independiente y autocontenida. Ideal para cada guía, documento normativo o recurso informativo que pueda distribuirse por sí solo.',
        icon: 'article',
        accent: 'primary',
        aplicacionArmeria: [
          'Guías de licencias y permisos',
          'Documentos sobre normativa vigente',
          'Artículos de seguridad y almacenamiento',
          'Recursos informativos por tema'
        ]
      },
      {
        id: 'section',
        tag: '<section>',
        title: 'Sección',
        description: 'Agrupa contenido temáticamente relacionado dentro de una página. Cada sección debe tener generalmente un encabezado que la identifique.',
        icon: 'section',
        accent: 'primary',
        aplicacionArmeria: [
          'Bloques de información por categoría',
          'Secciones de requisitos legales',
          'Áreas de tipos de armas',
          'Partes de un documento extenso'
        ]
      }
    ]
  }
];

export const ELEMENTOS_TIPS = {
  title: '¿Por qué usar elementos semánticos?',
  description: 'La estructura semántica mejora la experiencia del usuario y el mantenimiento del sitio. En un contexto de información especializada como la armería, es esencial para la accesibilidad y el SEO.',
  tips: [
    'Mejora la accesibilidad para lectores de pantalla y tecnologías asistivas',
    'Facilita el posicionamiento en buscadores (SEO) al definir la jerarquía del contenido',
    'Permite un código más mantenible y comprensible para desarrolladores',
    'Optimiza la navegación con teclado y dispositivos alternativos',
    'Estructura clara que beneficia a usuarios que buscan información legal y normativa'
  ]
};

export const ELEMENTOS_STATS = [
  { value: '7', label: 'Elementos semánticos principales', suffix: '' },
  { value: '100%', label: 'Mejor accesibilidad', suffix: '' },
  { value: 'SEO', label: 'Optimizado', suffix: '' }
];
