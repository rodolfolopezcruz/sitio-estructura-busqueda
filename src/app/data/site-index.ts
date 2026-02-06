export type SiteItemType = 'pagina' | 'seccion';

export type SiteItem = {
    id: string;
    tittle: string;
    descripcion: string;
    path: string; // Ruta Angular, ej: /menu
    type: SiteItemType; // para filtrar (búsqueda avanzada)
    section: string; // para filtrar por tema/seccion
    keywords: string[]; //busqueda simple
    otro?: string; // el simbolo de interrogación indica que el atributo puede ser opcional

}

export const SITE_INDEX: SiteItem[] = [
    {
        id: 'inicio',
        tittle: 'Inicio',
        descripcion: 'Página prinicpal del sitio de práctica',
        path: '/',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['inicio', 'home', 'principal', 'estructura'],
        otro: 'asdasd'
    },
    {
        id: 'elementos',
        tittle: 'Elementos del sitio',
        descripcion: 'Identifica los elementos que componen un sitio web',
        path: '/elementos',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['elementos', 'sitio', 'header', 'footer', 'main', 'layout'],
    },
    {
        id: 'menu',
        tittle: 'Menú',
        descripcion: 'Elementos principales del menú web y su utilidad',
        path: '/menu',
        type: 'pagina',
        section: 'Navegacion',
        keywords: ['menú', 'navegacion', 'navbar', 'links', 'persistente' ],
    },
    {
        id: 'mapa-sitio',
        tittle: 'Mapa del sitio',
        descripcion: 'Mapa del sitio web y su importancia',
        path: '/mapa-sitio',
        type: 'pagina',
        section: 'Mapa del sitio',
        keywords: ['mapa-sitio', 'sitemap', 'navegacion', 'estructura']
    },
    {
        id: 'breadcrumbs',
        tittle: 'Breadcrumbs',
        descripcion: 'Breadcrums o migas de pan del sitio web para mejorar la navegación',
        path: '/breadcrumbs',
        type: 'pagina',
        section: 'Breadcrumbs',
        keywords: ['breadcrumbs', 'migas-de-pan', 'navegacion', 'estructura', 'ubicacion']
    },
    {
        id: 'error-404',
        tittle: 'Error 404',
        descripcion: 'Página para rutas no existentes (404)',
        path: '/no-existe',
        type: 'pagina',
        section: 'Errores',
        keywords: ['error-404', 'pagina-no-encontrada', 'error', 'ruta', 'not-found', '404']
    },
];