export type Category = 'coffee' | 'cold' | 'food';

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  badge: string;
  image: string;
  description: string;
};

export const PRODUCTS: Product[] = [
  { id: 'latte', name: 'House Latte', category: 'coffee', price: 5.5, badge: 'Signature', image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Our signature espresso with velvety steamed milk and a hint of sweetness.' },
  { id: 'cap', name: 'Cappuccino', category: 'coffee', price: 5.25, badge: 'Classic', image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Rich espresso and silky foam, balanced and bold.' },
  { id: 'pour', name: 'Pour Over', category: 'coffee', price: 4.75, badge: 'Rotating', image: 'https://images.pexels.com/photos/685527/pexels-photo-685527.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Single-origin beans brewed by the cup to bring out every note.' },
  { id: 'espresso', name: 'Double Espresso', category: 'coffee', price: 3.75, badge: 'Bold', image: 'https://images.pexels.com/photos/2647936/pexels-photo-2647936.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'A bright, concentrated pull with a smooth crema.' },
  { id: 'coldbrew', name: 'Cold Brew', category: 'cold', price: 5.75, badge: 'Slow-steeped', image: 'https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=900', description: '16-hour steep for a smooth, chocolatey body with zero bitterness.' },
  { id: 'iced', name: 'Iced Latte', category: 'cold', price: 5.95, badge: 'Chilled', image: 'https://images.pexels.com/photos/2074122/pexels-photo-2074122.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Espresso over ice with cold milk — crisp and refreshing.' },
  { id: 'croissant', name: 'Butter Croissant', category: 'food', price: 4.25, badge: 'Baked daily', image: 'https://images.pexels.com/photos/461431/pexels-photo-461431.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Flaky, buttery, and baked fresh every morning.' },
  { id: 'combo', name: 'Coffee + Pastry', category: 'food', price: 8.95, badge: 'Best value', image: 'https://images.pexels.com/photos/1833769/pexels-photo-1833769.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Any house coffee paired with a fresh-baked pastry.' },
];

export const PRODUCT_MAP = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<string, Product>;

export function money(n: number) {
  return `$${n.toFixed(2)}`;
}
