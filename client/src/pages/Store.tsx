import { useState, useEffect } from 'react';
import { ShoppingCart, Star, Package, Shield, Truck, Check, Plus, Settings } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  imageEmoji: string;
  category: 'supplement' | 'device' | 'accessory';
  forCondition: 'ED' | 'PE' | 'both';
  bestseller?: boolean;
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'zinc-supplement',
    name: 'Premium Zinc Complex',
    description: 'High-absorption zinc for testosterone support & erectile health',
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviews: 2341,
    imageEmoji: '💊',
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
    imageEmoji: '🧪',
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
    imageEmoji: '🌿',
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
    imageEmoji: '💎',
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
    imageEmoji: '🎯',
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
    imageEmoji: '💨',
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
    imageEmoji: '☀️',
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
    imageEmoji: '🐟',
    category: 'supplement',
    forCondition: 'both',
  },
];

export default function Store() {
  const { condition, isSubscribed, user } = useApp();
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'supplement' | 'device' | 'accessory'>('all');
  const [cart, setCart] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('primemen_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {
        setCart([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('primemen_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('primemen_admin_products');
    if (savedProducts) {
      try {
        const parsed = JSON.parse(savedProducts);
        const activeProducts = parsed.filter((p: any) => p.isActive !== false);
        setProducts(activeProducts.length > 0 ? activeProducts : DEFAULT_PRODUCTS);
      } catch {
        setProducts(DEFAULT_PRODUCTS);
      }
    } else {
      setProducts(DEFAULT_PRODUCTS);
    }
  }, []);

  const filteredProducts = products.filter(product => {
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
    { key: 'all', label: 'All' },
    { key: 'supplement', label: 'Supplements' },
    { key: 'device', label: 'Devices' },
    { key: 'accessory', label: 'Accessories' },
  ];

  const isAdmin = localStorage.getItem('primemen_is_admin') === 'true';

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Health Store</h1>
            <p className="text-sm text-gray-500">
              Products for {condition === 'PE' ? 'lasting longer' : 'better performance'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && (
              <button 
                onClick={() => setLocation('/admin/products')}
                className="p-2 bg-blue-50 rounded-full"
                data-testid="button-admin-products"
              >
                <Settings size={20} className="text-blue-600" />
              </button>
            )}
            <button 
              onClick={() => setLocation('/cart')}
              className="relative p-2 bg-blue-50 rounded-full" 
              data-testid="button-cart"
            >
              <ShoppingCart size={22} className="text-blue-600" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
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
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
              data-testid={`filter-${cat.key}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-2 flex items-center gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-green-700 bg-green-50 px-2.5 py-1.5 rounded-full">
          <Shield size={12} />
          <span>Authentic</span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-700 bg-blue-50 px-2.5 py-1.5 rounded-full">
          <Truck size={12} />
          <span>Free Delivery</span>
        </div>
      </div>

      <div className="px-4 py-3 grid grid-cols-2 gap-3">
        {filteredProducts.map(product => (
          <Card 
            key={product.id} 
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            data-testid={`product-${product.id}`}
          >
            <div className="p-4">
              <div className="w-full h-24 bg-gray-50 rounded-xl flex items-center justify-center text-4xl mb-3">
                {product.imageEmoji}
              </div>
              
              {product.bestseller && (
                <span className="inline-block px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-semibold rounded-full mb-2">
                  BESTSELLER
                </span>
              )}
              
              <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 mb-1">
                {product.name}
              </h3>
              
              <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                {product.description}
              </p>
              
              <div className="flex items-center gap-1 mb-3">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                <span className="text-xs font-medium text-gray-700">{product.rating}</span>
                <span className="text-xs text-gray-400">({product.reviews.toLocaleString()})</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through ml-1">₹{product.originalPrice}</span>
                  )}
                </div>
              </div>
              
              <Button 
                size="sm" 
                onClick={() => addToCart(product.id)}
                className={`w-full h-9 mt-3 ${
                  cart.includes(product.id) 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-blue-600 hover:bg-blue-700'
                } text-white`}
                data-testid={`add-${product.id}`}
              >
                {cart.includes(product.id) ? (
                  <>
                    <Check size={14} className="mr-1" />
                    Added
                  </>
                ) : (
                  <>
                    <Plus size={14} className="mr-1" />
                    Add
                  </>
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 px-4">
          <Package size={48} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No products found in this category</p>
        </div>
      )}

      {isSubscribed && (
        <div className="px-4 mt-2">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Package size={16} className="text-green-600" />
              <span className="font-medium text-green-800 text-sm">Pro Member - 10% Off!</span>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 mt-4">
        <Card className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <h3 className="font-semibold text-blue-800 mb-2 text-sm">Why Buy From Us?</h3>
          <ul className="space-y-1.5 text-xs text-blue-700">
            <li className="flex items-center gap-2">
              <Check size={12} className="text-blue-600 flex-shrink-0" />
              100% Authentic & Lab-Tested
            </li>
            <li className="flex items-center gap-2">
              <Check size={12} className="text-blue-600 flex-shrink-0" />
              Discreet Packaging
            </li>
            <li className="flex items-center gap-2">
              <Check size={12} className="text-blue-600 flex-shrink-0" />
              Free Delivery Above ₹499
            </li>
            <li className="flex items-center gap-2">
              <Check size={12} className="text-blue-600 flex-shrink-0" />
              30-Day Money Back
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
