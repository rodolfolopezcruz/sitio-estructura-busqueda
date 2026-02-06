/**
 * Catalog data for legal firearms — types, calibers, and use categories.
 * Used for filtering in the catalog section.
 */

export type WeaponType = 'pistol' | 'rifle' | 'shotgun' | 'other';
export type Caliber = string;
export type UseCategory = 'sport' | 'hunting' | 'defense' | 'collection';

export interface CatalogItem {
  id: string;
  name: string;
  type: WeaponType;
  caliber: Caliber;
  use: UseCategory;
  description: string;
  imageUrl?: string;
  legalNote: string;
}

export const WEAPON_TYPES: { value: WeaponType; label: string }[] = [
  { value: 'pistol', label: 'Pistola' },
  { value: 'rifle', label: 'Rifle' },
  { value: 'shotgun', label: 'Escopeta' },
  { value: 'other', label: 'Otro' },
];

export const CALIBERS: string[] = [
  'Todos',
  '.22 LR',
  '9mm',
  '.40 S&W',
  '.45 ACP',
  '.223 Rem',
  '.308 Win',
  '12 ga',
  '20 ga',
];

export const USE_CATEGORIES: { value: UseCategory; label: string }[] = [
  { value: 'sport', label: 'Deporte' },
  { value: 'hunting', label: 'Caza' },
  { value: 'defense', label: 'Defensa' },
  { value: 'collection', label: 'Colección' },
];

/** Sample catalog items — replace with real data as needed */
export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: '1',
    name: 'Pistola deportiva 9mm',
    type: 'pistol',
    caliber: '9mm',
    use: 'sport',
    description: 'Diseñada para tiro deportivo y entrenamiento. Cumple normativas de seguridad.',
    legalNote: 'Requiere licencia y registro según legislación vigente.',
  },
  {
    id: '2',
    name: 'Rifle de precisión .308',
    type: 'rifle',
    caliber: '.308 Win',
    use: 'hunting',
    description: 'Rifle de cerrojo para caza mayor. Alta precisión y confiabilidad.',
    legalNote: 'Sujeto a permisos de caza y tenencia legal.',
  },
  {
    id: '3',
    name: 'Escopeta 12 ga',
    type: 'shotgun',
    caliber: '12 ga',
    use: 'hunting',
    description: 'Escopeta de uso múltiple: caza y tiro al plato.',
    legalNote: 'Documentación y almacenamiento según normativa local.',
  },
  {
    id: '4',
    name: 'Pistola .22 LR',
    type: 'pistol',
    caliber: '.22 LR',
    use: 'sport',
    description: 'Calibre reducido ideal para práctica y competición.',
    legalNote: 'Registro y condiciones de tenencia aplicables.',
  },
  {
    id: '5',
    name: 'Rifle .223 Rem',
    type: 'rifle',
    caliber: '.223 Rem',
    use: 'sport',
    description: 'Rifle semiautomático para tiro deportivo regulado.',
    legalNote: 'Cumplimiento de leyes de armas de fuego obligatorio.',
  },
  {
    id: '6',
    name: 'Pistola defensiva .40',
    type: 'pistol',
    caliber: '.40 S&W',
    use: 'defense',
    description: 'Diseño ergonómico para portación legal y defensa personal.',
    legalNote: 'Permiso de portación y entrenamiento requeridos.',
  },
];
