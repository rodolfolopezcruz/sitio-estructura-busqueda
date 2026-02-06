export interface InfoCardData {
  title: string;
  description: string;
  icon: 'shield' | 'certificate' | 'lock' | 'info';
  accent: 'primary' | 'secondary' | 'danger';
}

export interface StatData {
  value: string | number;
  label: string;
  suffix?: string;
}

export interface CategoryData {
  id: string;
  name: string;
  description: string;
  count: number;
}

export const HERO_CONTENT = {
  title: 'Armería & Seguridad',
  subtitle: 'Información especializada sobre armas de fuego, normativa, seguridad y procedimientos legales. Tu centro de referencia para conocer los aspectos regulatorios y técnicos del sector.'
};

export const INFO_CARDS: InfoCardData[] = [
  {
    title: 'Licencias y Permisos',
    description: 'Conoce los requisitos legales para la adquisición, porte y tenencia de armas en tu jurisdicción. Documentación necesaria, plazos y procedimientos actualizados.',
    icon: 'certificate',
    accent: 'primary'
  },
  {
    title: 'Seguridad y Almacenamiento',
    description: 'Guías sobre el correcto almacenamiento, manipulación y mantenimiento de armas de fuego. Prevención de accidentes y buenas prácticas.',
    icon: 'shield',
    accent: 'secondary'
  },
  {
    title: 'Normativa Vigente',
    description: 'Resumen de leyes, decretos y regulaciones que rigen el sector armamentístico. Actualizaciones sobre cambios legislativos relevantes.',
    icon: 'lock',
    accent: 'primary'
  },
  {
    title: 'Categorías y Clasificación',
    description: 'Información sobre los diferentes tipos de armas, clasificaciones legales y características técnicas de cada categoría.',
    icon: 'info',
    accent: 'secondary'
  }
];

export const STATS_DATA: StatData[] = [
  { value: '15+', label: 'Categorías de armas' },
  { value: '100%', label: 'Información verificada' },
  { value: '24/7', label: 'Acceso a recursos' }
];

export const CATEGORIES: CategoryData[] = [
  { id: '1', name: 'Armas Cortas', description: 'Pistolas y revólveres', count: 8 },
  { id: '2', name: 'Armas Largas', description: 'Escopetas y rifles', count: 12 },
  { id: '3', name: 'Deportivas', description: 'Tiro deportivo y caza', count: 6 },
  { id: '4', name: 'Colección', description: 'Antigüedades e históricas', count: 4 }
];
