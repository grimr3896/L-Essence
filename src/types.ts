export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Floral' | 'Woody' | 'Fresh' | 'Oriental';
  notes: string;
}

export interface NavItem {
  label: string;
  href: string;
}
