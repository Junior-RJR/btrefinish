export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  whatsappMessage: string;
  featured?: boolean;
}

export interface TechnicalDocument {
  id: string;
  title: string;
  type: 'FISPQ' | 'Boletim Técnico';
  fileUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Primer PU BT810',
    category: 'Primers',
    description: 'Secagem rápida, alto enchimento e fácil lixamento. Ideal para repintura automotiva de alta produtividade. Proporciona excelente aderência e proteção anticorrosiva.',
    image: 'https://picsum.photos/seed/primer/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o Primer PU BT810.',
    featured: true
  },
  {
    id: '2',
    name: 'Verniz C-700 Premium',
    category: 'Vernizes',
    description: 'Brilho intenso e duradouro. Excelente resistência a intempéries e raios UV. Fácil polimento e secagem rápida.',
    image: 'https://picsum.photos/seed/verniz/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o Verniz C-700 Premium.',
    featured: true
  },
  {
    id: '3',
    name: 'Massa Poliéster Universal',
    category: 'Massas',
    description: 'Fácil aplicação e lixamento. Ótima aderência em diversos substratos metálicos. Não deixa porosidade.',
    image: 'https://picsum.photos/seed/massa/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre a Massa Poliéster Universal.',
    featured: true
  },
  {
    id: '4',
    name: 'Tinta Automotiva Base Poliéster',
    category: 'Tintas',
    description: 'Sistema de cores prontas com alta cobertura e fidelidade de cor original. Secagem rápida e excelente alastramento.',
    image: 'https://picsum.photos/seed/tinta/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre as Tintas Poliéster Base Coat.',
    featured: true
  },
  {
    id: '5',
    name: 'Aguarrás - Diluente | Solvente - 900ml',
    category: 'Solventes',
    description: 'Usado para diluir qualquer produto desde que o fabricante recomende utilizar Aguarrás, consultar sempre o produto que será diluído.',
    image: 'https://picsum.photos/seed/solvent1/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre a Aguarrás 900ml.',
    featured: true
  },
  {
    id: '6',
    name: 'Aguarrás - Diluente | Solvente - 5L',
    category: 'Solventes',
    description: 'Usado para diluir qualquer produto desde que o fabricante recomende utilizar Aguarrás, consultar sempre o produto que será diluído.',
    image: 'https://picsum.photos/seed/solvent2/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre a Aguarrás 5L.',
    featured: true
  },
  {
    id: '7',
    name: 'Controle de Lixamento X9',
    category: 'Complementos',
    description: 'Revela riscos e defeitos, rapidez na preparação, fácil de aplicar e evita retrabalho.',
    image: 'https://picsum.photos/seed/x9/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o Controle de Lixamento X9.',
    featured: true
  },
  {
    id: '8',
    name: 'Diluente PU D-900 900ml',
    category: 'Solventes',
    description: 'Diluente específico para produtos de poliuretano e poliéster, garantindo secagem e brilho ideais.',
    image: 'https://picsum.photos/seed/d900/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o Diluente PU D-900.',
    featured: true
  },
  {
    id: '9',
    name: 'Diluente PU D-900 5L',
    category: 'Solventes',
    description: 'Diluente específico para produtos de poliuretano e poliéster em embalagem econômica.',
    image: 'https://picsum.photos/seed/d900-5l/400/400',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o Diluente PU D-900 5L.',
    featured: true
  }
];

// Add more mock products to reach ~30
for (let i = 10; i <= 30; i++) {
  PRODUCTS.push({
    id: `${i}`,
    name: `Produto BT Refinish ${i}`,
    category: i % 2 === 0 ? 'Complementos' : 'Acessórios',
    description: `Descrição detalhada do produto ${i} da linha BT Refinish. Qualidade garantida para o profissional.`,
    image: `https://picsum.photos/seed/prod${i}/400/400`,
    whatsappMessage: `Olá! Gostaria de saber mais sobre o Produto BT Refinish ${i}.`,
    featured: false
  });
}

export const DOCUMENTS: TechnicalDocument[] = [
  { id: '1', title: 'Boletim Técnico - Verniz B300', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '2', title: 'Boletim Técnico Seladora Plástico', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '3', title: 'Boletim Técnico Spray Metálico - BT Refinish', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '4', title: 'Boletim-Tecnico-Uso-Geral - BT Refisinh', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '5', title: 'FICHA TÉCNICA - ADESIVO PLÁSTICO BRANCO B2000 - BT REFINISH', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '6', title: 'FICHA TÉCNICA - BATE PEDRA - BT REFINISH', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '7', title: 'Ficha Técnica - Cola Para-Brisa 056 BT Refinish', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '8', title: 'Ficha Técnica - Massa Poliéster B5000', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '9', title: 'Ficha Técnica - Selante PU Flex 7221 BT Refinish', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '10', title: 'FICHA TÉCNICA - VERNIZ C-700 BT REFINISH', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '11', title: 'Ficha Técnica Cola BT Bond - Bt Refinish', type: 'Boletim Técnico', fileUrl: '#' },
  { id: '12', title: 'Ficha Técnica Selante PU Flex 7221(1)', type: 'Boletim Técnico', fileUrl: '#' },
];

export const WHATSAPP_NUMBER = '551125966672';
