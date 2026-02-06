/**
 * FAQ content for legal firearms education.
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: '1',
    question: '¿Qué documentación necesito para comprar un arma legalmente?',
    answer: 'Depende de la jurisdicción. Por lo general se requiere identificación oficial, comprobante de domicilio, antecedentes penales y, en muchos casos, licencia de tenencia o permiso de compra. Consulte siempre la normativa local actualizada.',
  },
  {
    id: '2',
    question: '¿Cómo debo almacenar las armas en casa?',
    answer: 'Las armas deben guardarse descargadas, en un armero o caja fuerte, con munición separada y fuera del alcance de menores. Las leyes suelen exigir dispositivos de seguridad específicos.',
  },
  {
    id: '3',
    question: '¿Qué responsabilidades tengo como titular de un arma?',
    answer: 'Usted es responsable de su uso seguro, del almacenamiento conforme a la ley y de reportar pérdidas o robos. El incumplimiento puede acarrear sanciones penales y civiles.',
  },
  {
    id: '4',
    question: '¿Puedo portar mi arma en público?',
    answer: 'La portación en público está regulada por ley. En la mayoría de países requiere un permiso de portación expedido por las autoridades, tras cumplir requisitos de capacitación y antecedentes.',
  },
  {
    id: '5',
    question: '¿Dónde puedo entrenar de forma segura?',
    answer: 'Solo en polígonos o clubes autorizados. El uso de armas en lugares no autorizados es ilegal y peligroso. Recomendamos cursos de manejo seguro antes de cualquier compra.',
  },
];
