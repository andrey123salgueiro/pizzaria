import heroPizzaImg from '../assets/images/hero_pizzaria_flamingos_1796305720964.jpg';
import premiumRuculaImg from '../assets/images/pizza_premium_rucula_1796305720888.jpg';
import calabresaEspecialImg from '../assets/images/pizza_calabresa_especial_1796305721036.jpg';
import chocolateMorangoImg from '../assets/images/pizza_chocolate_morango_1796305721674.jpg';

export type PizzaCategory = 'tradicionais' | 'premium' | 'doces' | 'bebidas';
export type PrepMethod = 'pre-assada' | 'assada';
export type PizzaSize = 'grande' | 'broto';

export interface MenuItem {
  id: string;
  name: string;
  category: PizzaCategory;
  categoryLabel: string;
  description: string;
  image: string;
  priceGrande: number;
  priceBroto?: number;
  highlight?: string;
  supportsPrep: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  rating: number;
  quote: string;
}

export const BUSINESS_INFO = {
  name: 'Pizzaria Flamingos',
  rating: 5.0,
  reviewCount: 13,
  addressLine1: 'Rua Albatroz Real, N° 15 - Sl 02',
  neighborhood: 'Del Condor, Arapongas - PR',
  postalCode: '86703-341, Brasil',
  fullAddress: 'Rua Albatroz Real, N° 15 - Sl 02 - Del Condor, Arapongas - PR, 86703-341, Brasil',
  plusCode: 'JH4H+JF Arapongas, Paraná, Brasil',
  opensAt: '18:20',
  opensHour: 18,
  opensMinute: 20,
  closesHour: 23,
  phoneDisplay: '+55 43 99603-4834',
  whatsappDigits: '5543996034834',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Albatroz+Real+15+Del+Condor+Arapongas+PR+86703-341',
  womenOwnedLabel: 'Empresa de empreendedoras',
  serviceModes: ['Refeição no local', 'Entrega super rápida', 'Retirada pré-assada'],
  heroImage: heroPizzaImg,
  kitchenImage: '/imagens/forno%20a%20lenha.png',
  diningImage: '/imagens/ambiente%20aconchegante.png',
};

export const QUALITY_MARQUEE_ITEMS = [
  'A melhor pizza pré-assada de Arapongas',
  'Nota 5,0 no Google (13 avaliações)',
  'Ingredientes frescos e massa bem recheada',
  'Cardápio Premium artesanal',
  'Entrega super rápida no Del Condor e região',
  'Abre todos os dias às 18:20',
  'Empresa de empreendedoras em Arapongas',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'calabresa-flamingos',
    name: 'Calabresa & Pepperoni da Casa',
    category: 'tradicionais',
    categoryLabel: 'Tradicional',
    description:
      'Calabresa fatiada e pepperoni selecionados sobre muçarela derretida, cebola roxa, azeitonas pretas e orégano fresco.',
    image: calabresaEspecialImg,
    priceGrande: 49.9,
    priceBroto: 34.9,
    highlight: 'Mais pedida',
    supportsPrep: true,
  },
  {
    id: 'mussarela-artesanal',
    name: 'Muçarela Especial',
    category: 'tradicionais',
    categoryLabel: 'Tradicional',
    description:
      'Molho de tomate artesanal bem temperado, camada generosa de muçarela fresca, azeitonas pretas e orégano.',
    image: '/imagens/pizza%20musarela.png',
    priceGrande: 44.9,
    priceBroto: 31.9,
    supportsPrep: true,
  },
  {
    id: 'marguerita-fresca',
    name: 'Marguerita Manjericão',
    category: 'tradicionais',
    categoryLabel: 'Tradicional',
    description:
      'Tomates selecionados, muçarela derretida, folhas frescas de manjericão e fio de azeite extra virgem.',
    image: '/imagens/marguerita.png',
    priceGrande: 46.9,
    priceBroto: 32.9,
    supportsPrep: true,
  },
  {
    id: 'portuguesa-completa',
    name: 'Portuguesa Bem Recheada',
    category: 'tradicionais',
    categoryLabel: 'Tradicional',
    description:
      'Presunto cozido, ovos frescos, cebola em rodelas, ervilha, azeitonas pretas e muçarela generosa.',
    image: '/imagens/portuguesa%20com%20azeitonas.png',
    priceGrande: 52.9,
    priceBroto: 36.9,
    supportsPrep: true,
  },
  {
    id: 'parma-rucula-premium',
    name: 'Parma com Rúcula & Parmesão',
    category: 'premium',
    categoryLabel: 'Cardápio Premium',
    description:
      'Presunto parma fatiado, rúcula selvagem fresca, lascas de parmesão curado e tomates cereja sobre massa leve.',
    image: premiumRuculaImg,
    priceGrande: 64.9,
    priceBroto: 44.9,
    highlight: 'Cardápio Premium',
    supportsPrep: true,
  },
  {
    id: 'jardim-vegetariana',
    name: 'Vegetariana do Chef',
    category: 'premium',
    categoryLabel: 'Cardápio Premium',
    description:
      'Brócolis frescos, palmito macio, champignon salteado, pimentões coloridos e cobertura cremosa de muçarela.',
    image: '/imagens/vegetariana.png',
    priceGrande: 54.9,
    priceBroto: 38.9,
    supportsPrep: true,
  },
  {
    id: 'chocolate-morango',
    name: 'Chocolate ao Leite & Morangos',
    category: 'doces',
    categoryLabel: 'Pizza Doce',
    description:
      'Massa doce assada no ponto certo, ganache cremosa de chocolate ao leite, morangos frescos e raspas de chocolate.',
    image: chocolateMorangoImg,
    priceGrande: 47.9,
    priceBroto: 33.9,
    highlight: 'Favorita doce',
    supportsPrep: true,
  },
  {
    id: 'coca-cola-2l',
    name: 'Refrigerante 2 Litros',
    category: 'bebidas',
    categoryLabel: 'Bebida',
    description:
      'Coca-Cola Tradicional, Coca-Cola Zero ou Guaraná Antarctica bem gelado para acompanhar sua pizza.',
    image: '/imagens/pizza%20e%20vinho.png',
    priceGrande: 14.0,
    supportsPrep: false,
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'kawana',
    author: 'Kawana Valério',
    meta: '1 avaliação · 1 foto',
    timeAgo: 'uma semana atrás',
    rating: 5,
    quote:
      'A melhor pizza pré assada da cidade, otimo atendimento e entrega super rápido. Pizza com ingredientes frescos e a pizza vem bem recheada. Super indico!',
  },
  {
    id: 'natalia',
    author: 'Natália Dallapola',
    meta: '3 avaliações · 1 foto',
    timeAgo: '2 semanas atrás',
    rating: 5,
    quote:
      'Minha pizzaria favorita ❤️ coisas de qualidade é um $$ ótimo, Cardápio premium é sensacional Podem pedir sem medooo Atendimento excelente 👏🏻👏🏻',
  },
  {
    id: 'fatima',
    author: 'Fátima Pereira de Souza',
    meta: '9 avaliações',
    timeAgo: '2 semanas atrás',
    rating: 5,
    quote:
      'Atendimento rápido e simpático, a melhor pizza que já comi, bem recheada, uma massa saborosa, nota 10, recomendo.',
  },
];

export const REVIEW_SNIPPETS = [
  '“Pizzas saborosas, atendimento eficiente e entrega super rápido”',
  '“Pizza com produtos de qualidade.”',
  '“A melhor pizza pré assada da cidade, ótimo atendimento e entrega super rápido.”',
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function isPizzeriaOpenNow(date = new Date()): boolean {
  const minutesNow = date.getHours() * 60 + date.getMinutes();
  const opensAtMinutes = BUSINESS_INFO.opensHour * 60 + BUSINESS_INFO.opensMinute;
  const closesAtMinutes = BUSINESS_INFO.closesHour * 60 + 30;
  return minutesNow >= opensAtMinutes && minutesNow <= closesAtMinutes;
}
