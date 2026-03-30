import { Product, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Shop', href: '#shop' },
  { label: 'Our Story', href: '#about' },
  { label: 'Contact', href: '#footer' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Rose',
    description: 'A mysterious blend of dark rose and spiced amber.',
    price: 185,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    category: 'Floral',
    notes: 'Damask Rose, Pink Pepper, Amber'
  },
  {
    id: '2',
    name: 'Cedar Whisper',
    description: 'Earthy cedarwood meets fresh morning dew.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800',
    category: 'Woody',
    notes: 'Cedar, Vetiver, Bergamot'
  },
  {
    id: '3',
    name: 'Azure Breeze',
    description: 'Crisp citrus notes dancing with sea salt.',
    price: 145,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    category: 'Fresh',
    notes: 'Sea Salt, Grapefruit, Sage'
  },
  {
    id: '4',
    name: 'Golden Saffron',
    description: 'Opulent saffron layered with warm vanilla.',
    price: 210,
    image: 'https://images.unsplash.com/photo-1512777576244-b846ac3d816f?auto=format&fit=crop&q=80&w=800',
    category: 'Oriental',
    notes: 'Saffron, Vanilla, Oud'
  },
  {
    id: '5',
    name: 'Velvet Peony',
    description: 'Soft peony petals with a hint of red apple.',
    price: 175,
    image: 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&q=80&w=800',
    category: 'Floral',
    notes: 'Peony, Red Apple, Suede'
  },
  {
    id: '6',
    name: 'Sandalwood Soul',
    description: 'Creamy sandalwood with a touch of cardamom.',
    price: 195,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
    category: 'Woody',
    notes: 'Sandalwood, Cardamom, Iris'
  }
];

export const CATEGORIES = ['All', 'Floral', 'Woody', 'Fresh', 'Oriental'] as const;
