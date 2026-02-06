/**
 * Legal and regulatory content for the firearms education section.
 */

export interface LegalSection {
  title: string;
  content: string;
}

export const LEGAL_SECTIONS: LegalSection[] = [
  {
    title: 'Cumplimiento normativo',
    content: 'La venta y tenencia de armas de fuego están reguladas por leyes federales y locales. Es obligación del comprador conocer y cumplir la normativa vigente en su jurisdicción, incluyendo registro, almacenamiento y transporte.',
  },
  {
    title: 'Requisitos de compra',
    content: 'Suelen exigirse identificación válida, antecedentes penales, comprobante de domicilio y, según el caso, licencia de tenencia o permiso de compra. Los requisitos pueden variar según el tipo de arma y el uso previsto.',
  },
  {
    title: 'Responsabilidad del titular',
    content: 'El titular es responsable del uso seguro del arma, de su custodia y de reportar cualquier pérdida o robo a las autoridades. El incumplimiento puede resultar en responsabilidad civil y penal.',
  },
];

export const LEGAL_DISCLAIMER =
  'Este sitio tiene fines informativos y educativos. No constituye asesoría legal. Consulte siempre la legislación actual y, si es necesario, a un profesional del derecho en su país o estado.';
