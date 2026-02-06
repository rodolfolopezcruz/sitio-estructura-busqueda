/**
 * Testimonials for the firearms education site (safety, training, compliance).
 */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'La información clara sobre requisitos legales y seguridad me ayudó a tomar la decisión correcta y a almacenar mi arma de forma responsable.',
    author: 'Carlos M.',
    role: 'Titular de licencia',
  },
  {
    id: '2',
    quote: 'Encontré el curso de manejo seguro que necesitaba. La prioridad es siempre la educación y el cumplimiento de la ley.',
    author: 'Ana R.',
    role: 'Practicante de tiro deportivo',
  },
  {
    id: '3',
    quote: 'Como cazador, valoramos que se destaque la responsabilidad y el respeto por las normativas en cada paso.',
    author: 'Luis G.',
    role: 'Cazador con licencia',
  },
];
