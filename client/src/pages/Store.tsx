import { useState } from 'react';
import { ShoppingCart, Star, ChevronRight, Package, Shield, Truck, Check } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: 'supplement' | 'device' | 'accessory';
  forCondition: 'ED' | 'PE' | 'both';
  bestseller?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 'zinc-supplement',
    name: 'Premium Zinc Complex',
    description: 'High-absorption zinc for testosterone support & erectile health',
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviews: 2341,
    image: '💊',
    category: 'supplement',
    forCondition: 'ED',
    bestseller: true,
  },
  {
    id: 'l-arginine',
    name: 'L-Arginine 1000mg',
    description: 'Nitric oxide booster for improved blood flow',
    price: 449,
    originalPrice: 599,
    rating: 4.7,
    reviews: 1856,
    image: '🧪',
    category: 'supplement',
    forCondition: 'ED',
  },
  {
    id: 'ashwagandha',
    name: 'Ashwagandha KSM-66',
    description: 'Stress relief & hormonal balance for better performance',
    price: 699,
    originalPrice: 899,
    rating: 4.9,
    reviews: 3102,
    image: '🌿',
    category: 'supplement',
    forCondition: 'both',
    bestseller: true,
  },
  {
    id: 'magnesium',
    name: 'Magnesium Glycinate',
    description: 'Calms nervous system for better control & relaxation',
    price: 399,
    rating: 4.6,
    reviews: 1423,
    image: '💎',
    category: 'supplement',
    forCondition: 'PE',
  },
  {
    id: 'kegel-trainer',
    name: 'Smart Kegel Trainer',
    description: 'Biofeedback device for pelvic floor strengthening',
    price: 2999,
    originalPrice: 3999,
    rating: 4.8,
    reviews: 892,
    image: '🎯',
    category: 'device',
    forCondition: 'both',
  },
  {
    id: 'delay-spray',
    name: 'Delay Spray (Lidocaine)',
    description: 'Clinically tested desensitizing spray for longer lasting',
    price: 799,
    originalPrice: 999,
    rating: 4.5,
    reviews: 2156,
    image: '💨',
    category: 'accessory',
    forCondition: 'PE',
    bestseller: true,
  },
  {
    id: 'vitamin-d3',
    name: 'Vitamin D3 + K2',
    description: 'Essential for testosterone production & mood',
    price: 349,
    rating: 4.7,
    reviews: 1678,
    image: '☀️',
    category: 'supplement',
    forCondition: 'ED',
  },
  {
    id: 'omega3',
    name: 'Omega-3 Fish Oil',
    description: 'Reduces inflammation & improves cardiovascular health',
    price: 549,
    originalPrice: 699,
    rating: 4.6,
    reviews: 2034,
    image: '🐟',
    category: 'supplement',
    forCondition: 'both',
  },
];

export default function Store() {
  const { condition, isSubscribed } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'supplement' | 'device' | 'accessory'>('all');
  const [cart, setCart] = useState<string[]>([]);

  const filteredProducts = PRODUCTS.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const conditionMatch = product.forCondition === 'both' || product.forCondition === condition;
    return categoryMatch && conditionMatch;
  });

  const addToCart = (productId: string) => {
    if (!cart.includes(productId)) {
      setCart(prev => [...prev, productId]);
    }
  };

  const categories = [
    { key: 'all', label: 'All Products' },
    { key: 'supplement', label: 'Supplements' },
    { key: 'device', label: 'Devices' },
    { key: 'accessory', label: 'Accessories' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Health Store</h1>
            <p className="text-sm text-muted-foreground">
              Products for {condition === 'PE' ? 'lasting longer' : 'better performance'}
            </p>
          </div>
          <button className="relative p-2 bg-primary/10 rounded-full" data-testid="button-cart">
            <ShoppingCart size={22} className="text-primary" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="px-4 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.key
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
              data-testid={`filter-${cat.key}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-2 flex items-center gap-2 text-sm">
        <Shield size={14} className="text-green-600" />
        <span className="text-green-700">100% Authentic Products</span>
        <span className="text-muted-foreground">•</span>
        <Truck size={14} className="text-blue-600" />
        <span className="text-blue-700">Free Delivery</span>
      </div>

      <div className="px-4 py-2 space-y-4">
        {filteredProducts.map(product => (
          <div 
            key={product.id} 
            className="bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-shadow"
            data-testid={`product-${product.id}`}
          >
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-muted rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                {product.image}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    {product.bestseller && (
                      <span className="inline-block px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-medium rounded-full mb-1">
                        Bestseller
                      </span>
                    )}
                    <h3 className="font-semibold text-foreground">{product.name}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{product.description}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-foreground">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => addToCart(product.id)}
                    className="bg-primary text-white"
                    data-testid={`add-${product.id}`}
                  >
                    {cart.includes(product.id) ? (
                      <>
                        <Check size={14} className="mr-1" />
                        Added
                      </>
                    ) : (
                      'Add to Cart'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isSubscribed && (
        <div className="px-4 mt-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Package size={18} className="text-green-600" />
              <span className="font-medium text-green-800">Pro Member Discount</span>
            </div>
            <p className="text-sm text-green-700 mt-1">
              As a Pro member, you get 10% off on all products!
            </p>
          </div>
        </div>
      )}

      <div className="px-4 mt-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-semibold text-blue-800 mb-2">Why Buy From Us?</h3>
          <ul className="space-y-2 text-sm text-blue-700">
            <li className="flex items-center gap-2">
              <Check size={14} className="text-blue-600" />
              100% Authentic & Lab-Tested Products
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-blue-600" />
              Discreet Packaging for Privacy
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-blue-600" />
              Free Delivery on Orders Above ₹499
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-blue-600" />
              30-Day Money Back Guarantee
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
