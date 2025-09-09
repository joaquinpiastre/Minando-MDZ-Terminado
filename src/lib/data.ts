import { Product, SocialLink, Benefit } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'S19 Kpro 120TH',
    algorithm: 'SHA-256 (BTC)',
    price: 1900,
    image: '/images/Bitmains21.jpg',
    hashRate: '120 TH/s',
    powerConsumption: '2760W'
  },
  {
    id: '2',
    name: 'S21+ 225TH',
    algorithm: 'SHA-256 (BTC)',
    price: 4450,
    image: '/images/Bitmains21.jpg',
    hashRate: '225 TH/s',
    powerConsumption: '3560W'
  },
  {
    id: '3',
    name: 'S19 Pro+ hyd 191TH',
    algorithm: 'SHA-256 (BTC)',
    price: 2450,
    image: '/images/Bitmainhydra.jpg',
    hashRate: '191 TH/s',
    powerConsumption: '5445W'
  },
  {
    id: '4',
    name: 'S19 Xp hyd 257TH',
    algorithm: 'SHA-256 (BTC)',
    price: 3500,
    image: '/images/Bitmainhydra.jpg',
    hashRate: '257 TH/s',
    powerConsumption: '3510W'
  },
  {
    id: '5',
    name: 'S19 Xp + hyd 279TH',
    algorithm: 'SHA-256 (BTC)',
    price: 4100,
    image: '/images/Bitmainhydra.jpg',
    hashRate: '279 TH/s',
    powerConsumption: '3425W'
  },
  {
    id: '6',
    name: 'KA3   173TH',
    algorithm: 'KADENA',
    price: 2350,
    image: '/images/Bitmains21.jpg',
    hashRate: '173 TH/s',
    powerConsumption: '3160W'
  },
  {
    id: '7',
    name: 'KS5 Pro 21TH',
    algorithm: 'KASPA',
    price: 2250,
    image: '/images/Bitmains21.jpg',
    hashRate: '21 TH/s',
    powerConsumption: '3150W'
  },
  {
    id: '8',
    name: 'KS5 20TH',
    algorithm: 'KASPA',
    price: 1900,
    image: '/images/Bitmains21.jpg',
    hashRate: '20 TH/s',
    powerConsumption: '3000W'
  },
  {
    id: '9',
    name: 'Avalon Q 90TH',
    algorithm: 'SHA-256 (BTC)',
    price: 2500,
    image: '/images/AvalonQ90.jpg',
    hashRate: '90 TH/s',
    powerConsumption: '1670W'
  },
  {
    id: '10',
    name: 'Avalon Mini3 37.5TH',
    algorithm: 'SHA-256 (BTC)',
    price: 1800,
    image: '/images/AvalonMini.jpg',
    hashRate: '37.5 TH/s',
    powerConsumption: '800W'
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: 'WhatsApp',
    url: 'https://wa.me/message/Y35PQDU5V3JPP1',
    icon: '/icons/whatsapp.svg'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/minando.mdz/#',
    icon: '/icons/instagram.svg'
  },
  {
    name: 'Gmail',
    url: 'minandomdz@gmail.com',
    icon: '/icons/gmail.svg'
  }
];

export const benefits: Benefit[] = [
  {
    title: 'Equipos Garantizados',
    description: 'Testeamos todos nuestros equipos ASIC, nuevos y usados. Ofrecemos 1 año de garantía en nuestros equipos nuevos.',
    icon: '🛡️'
  },
  {
    title: 'Asesoramiento Profesional',
    description: 'Te guiamos paso a paso para que comiences a minar con éxito.',
    icon: '👨‍💼'
  },
  {
    title: 'Soporte Técnico',
    description: 'Brindamos soporte en instalación, configuración y mantenimiento.',
    icon: '🔧'
  }
];

export const infoBlocks = [
  {
    title: '🧠 ¿Qué es la Minería de Criptomonedas?',
    content: 'La minería es el proceso mediante el cual se validan y registran transacciones en una red blockchain como Bitcoin. Los mineros resuelven problemas matemáticos con hardware especializado para agregar bloques y recibir recompensas en criptomonedas.'
  },
  {
    title: '⚙️ ¿Qué es un ASIC y por qué se usa?',
    content: 'Un ASIC es un circuito diseñado exclusivamente para minar criptomonedas. Son mucho más eficientes que las GPU o CPUs y permiten una minería profesional enfocada en la rentabilidad.'
  },
  {
    title: '💰 Rentabilidad y Factores Clave',
    content: 'La rentabilidad depende del precio de la cripto, dificultad de red, consumo eléctrico, costo energético y refrigeración. Un análisis correcto y buen asesoramiento hacen la diferencia en este negocio.'
  }
];
