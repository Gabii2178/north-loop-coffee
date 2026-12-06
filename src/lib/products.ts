export type Category = 'coffee' | 'cold' | 'food' | 'beans' | 'merch';

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  compareAt?: number;
  badge?: string;
  image: string;
  description: string;
  tags: string[];
  rating: number;
  reviews: number;
  available: boolean;
  featured?: boolean;
  calories?: number;
  popular?: boolean;
};

export const PRODUCTS: Product[] = [
  // --- Coffee ---
  { id: 'latte', name: 'House Latte', category: 'coffee', price: 5.5, badge: 'Signature', popular: true, rating: 4.9, reviews: 412, available: true, calories: 150, tags: ['hot','milk','signature'], image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Our signature espresso with velvety steamed milk and a hint of sweetness. The cup that built this cafe.' },
  { id: 'cap', name: 'Cappuccino', category: 'coffee', price: 5.25, badge: 'Classic', rating: 4.8, reviews: 298, available: true, calories: 120, tags: ['hot','classic'], image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Rich espresso, silky microfoam, and a cocoa-dusted finish. Balanced and bold.' },
  { id: 'pour', name: 'Single-Origin Pour Over', category: 'coffee', price: 4.75, badge: 'Rotating', featured: true, rating: 4.9, reviews: 187, available: true, calories: 5, tags: ['hot','pour-over','single-origin'], image: 'https://images.pexels.com/photos/4425744/pexels-photo-4425744.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Rotating single-origin beans brewed by the cup to bring out every bright, nuanced note.' },
  { id: 'espresso', name: 'Double Espresso', category: 'coffee', price: 3.75, badge: 'Bold', rating: 4.7, reviews: 154, available: true, calories: 10, tags: ['hot','strong'], image: 'https://images.pexels.com/photos/11160148/pexels-photo-11160148.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'A bright, concentrated pull with a smooth honey crema. Short, intense, perfect.' },
  { id: 'flatwhite', name: 'Flat White', category: 'coffee', price: 5.5, badge: 'Smooth', rating: 4.8, reviews: 203, available: true, calories: 130, tags: ['hot','milk'], image: 'https://images.pexels.com/photos/36851643/pexels-photo-36851643.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Double ristretto with velvet-steamed milk. Smaller, stronger, silkier than a latte.' },
  { id: 'mocha', name: 'Mocha', category: 'coffee', price: 5.95, badge: 'Indulgent', popular: true, rating: 4.8, reviews: 321, available: true, calories: 290, tags: ['hot','chocolate'], image: 'https://images.pexels.com/photos/22884700/pexels-photo-22884700.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Espresso, dark chocolate, and steamed milk topped with lightly sweetened cream.' },
  // --- Cold ---
  { id: 'coldbrew', name: 'Slow-Steep Cold Brew', category: 'cold', price: 5.75, badge: 'Slow-steeped', featured: true, popular: true, rating: 4.9, reviews: 445, available: true, calories: 15, tags: ['cold','smooth'], image: 'https://images.pexels.com/photos/36873340/pexels-photo-36873340.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Steeped for 16 hours for a smooth, chocolatey body with zero bitterness. Built for warm afternoons.' },
  { id: 'iced', name: 'Iced Latte', category: 'cold', price: 5.95, badge: 'Chilled', rating: 4.7, reviews: 231, available: true, calories: 140, tags: ['cold','milk'], image: 'https://images.pexels.com/photos/6895939/pexels-photo-6895939.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Double espresso over ice with cold milk — crisp, refreshing, and never watered down.' },
  { id: 'iced-americano', name: 'Iced Americano', category: 'cold', price: 4.25, rating: 4.6, reviews: 112, available: true, calories: 10, tags: ['cold','strong'], image: 'https://images.pexels.com/photos/37043176/pexels-photo-37043176.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Espresso poured over cold filtered water and ice. Clean, bright, and invigorating.' },
  // --- Food ---
  { id: 'croissant', name: 'Butter Croissant', category: 'food', price: 4.25, badge: 'Baked daily', popular: true, rating: 4.9, reviews: 388, available: true, calories: 280, tags: ['pastry','fresh'], image: 'https://images.pexels.com/photos/15023803/pexels-photo-15023803.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Flaky, buttery, and baked fresh every morning in-house. Shatteringly crisp outside, soft inside.' },
  { id: 'banana-bread', name: 'Banana Walnut Bread', category: 'food', price: 4.5, badge: 'Homemade', rating: 4.8, reviews: 176, available: true, calories: 310, tags: ['sweet','homemade'], image: 'https://images.pexels.com/photos/4114145/pexels-photo-4114145.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Moist, warmly spiced, and loaded with toasted walnuts. Best served warm with butter.' },
  { id: 'avocado-toast', name: 'Avocado Toast', category: 'food', price: 9.5, badge: 'Fresh', featured: true, rating: 4.7, reviews: 264, available: true, calories: 340, tags: ['fresh','brunch'], image: 'https://images.pexels.com/photos/7936964/pexels-photo-7936964.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Sourdough, smashed avocado, chili crunch, and a soft-boiled egg. Simple, bright, satisfying.' },
  { id: 'combo', name: 'Coffee + Pastry Morning Combo', category: 'food', price: 8.95, compareAt: 10.75, badge: 'Best value', featured: true, rating: 5.0, reviews: 512, available: true, tags: ['combo','value'], image: 'https://images.pexels.com/photos/461313/pexels-photo-461313.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Any house coffee paired with a fresh-baked pastry. The easiest good morning you\'ll have all week.' },
  // --- Beans ---
  { id: 'beans-house', name: 'House Blend Beans (12 oz)', category: 'beans', price: 18, badge: 'Roasted in-house', popular: true, rating: 4.9, reviews: 298, available: true, tags: ['beans','house'], image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Our signature blend — chocolatey, balanced, and sweet. Roasted in small batches weekly. Whole bean.' },
  { id: 'beans-ethiopia', name: 'Ethiopia Yirgacheffe (12 oz)', category: 'beans', price: 22, badge: 'Single origin', rating: 4.9, reviews: 141, available: true, tags: ['beans','single-origin'], image: 'https://images.pexels.com/photos/30444143/pexels-photo-30444143.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Floral, citrus, and tea-like. Light roast that shines as pour over. Whole bean.' },
  // --- Merch ---
  { id: 'mug', name: 'North Loop Ceramic Mug', category: 'merch', price: 24, badge: 'Limited', rating: 5.0, reviews: 89, available: true, tags: ['merch','gift'], image: 'https://images.pexels.com/photos/10065059/pexels-photo-10065059.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Hand-glazed stoneware mug with our neighborhood mark. Dishwasher and microwave safe.' },
];

export const PRODUCT_MAP = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<string, Product>;

export const CATEGORIES: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'cold', label: 'Cold Drinks' },
  { id: 'food', label: 'Food & Pastry' },
  { id: 'beans', label: 'Beans' },
  { id: 'merch', label: 'Merch' },
];

export function money(n: number) {
  return `$${n.toFixed(2)}`;
}
