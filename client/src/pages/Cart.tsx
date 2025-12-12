import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Trash2, ShoppingBag, CreditCard, Check, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useApp } from '@/lib/app-context';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageEmoji: string;
  category: string;
  forCondition: string;
}

const DEFAULT_PRODUCTS: Product[] = [
  { id: 'zinc-supplement', name: 'Premium Zinc Complex', description: 'High-absorption zinc', price: 599, originalPrice: 799, imageEmoji: '💊', category: 'supplement', forCondition: 'ED' },
  { id: 'l-arginine', name: 'L-Arginine 1000mg', description: 'Nitric oxide booster', price: 449, originalPrice: 599, imageEmoji: '🧪', category: 'supplement', forCondition: 'ED' },
  { id: 'ashwagandha', name: 'Ashwagandha KSM-66', description: 'Stress relief & hormonal balance', price: 699, originalPrice: 899, imageEmoji: '🌿', category: 'supplement', forCondition: 'both' },
  { id: 'magnesium', name: 'Magnesium Glycinate', description: 'Calms nervous system', price: 399, imageEmoji: '💎', category: 'supplement', forCondition: 'PE' },
  { id: 'kegel-trainer', name: 'Smart Kegel Trainer', description: 'Biofeedback device', price: 2999, originalPrice: 3999, imageEmoji: '🎯', category: 'device', forCondition: 'both' },
  { id: 'delay-spray', name: 'Delay Spray (Lidocaine)', description: 'Desensitizing spray', price: 799, originalPrice: 999, imageEmoji: '💨', category: 'accessory', forCondition: 'PE' },
  { id: 'vitamin-d3', name: 'Vitamin D3 + K2', description: 'Essential for testosterone', price: 349, imageEmoji: '☀️', category: 'supplement', forCondition: 'ED' },
  { id: 'omega3', name: 'Omega-3 Fish Oil', description: 'Reduces inflammation', price: 549, originalPrice: 699, imageEmoji: '🐟', category: 'supplement', forCondition: 'both' },
];

export default function Cart() {
  const [, setLocation] = useLocation();
  const { isSubscribed } = useApp();
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod',
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('primemen_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch {
        setCartItems([]);
      }
    }
    
    const savedProducts = localStorage.getItem('primemen_store_products');
    if (savedProducts) {
      try {
        const parsed = JSON.parse(savedProducts);
        setProducts(parsed.length > 0 ? parsed : DEFAULT_PRODUCTS);
      } catch {
        setProducts(DEFAULT_PRODUCTS);
      }
    } else {
      setProducts(DEFAULT_PRODUCTS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('primemen_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const cartProducts = cartItems.map(id => products.find(p => p.id === id)).filter(Boolean) as Product[];
  
  const subtotal = cartProducts.reduce((sum, p) => sum + p.price, 0);
  const discount = isSubscribed ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal - discount + deliveryFee;

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(id => id !== productId));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isFormValid = formData.name && formData.phone && formData.address && formData.city && formData.pincode;

  const handlePlaceOrder = () => {
    if (!isFormValid) return;
    setOrderPlaced(true);
    setCartItems([]);
    localStorage.removeItem('primemen_cart');
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="bg-white p-8 rounded-2xl text-center max-w-md w-full">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Order Placed!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your order. You will receive a confirmation on your phone shortly.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Truck size={16} />
              <span>Expected delivery in 3-5 business days</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Shield size={16} />
              <span>Discreet packaging guaranteed</span>
            </div>
          </div>
          <Button
            onClick={() => setLocation('/store')}
            className="w-full bg-blue-600 text-white"
            data-testid="button-continue-shopping"
          >
            Continue Shopping
          </Button>
        </Card>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="min-h-screen bg-gray-50 pb-24">
        <div className="bg-white border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowCheckout(false)}
              className="p-2 -ml-2 text-gray-500"
              data-testid="button-back-checkout"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Checkout</h1>
              <p className="text-sm text-gray-500">Fill in your delivery details</p>
            </div>
          </div>
        </div>

        <div className="px-4 py-4 space-y-4">
          <Card className="bg-white p-4 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-4">Delivery Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full h-11 px-3 border border-gray-200 rounded-lg text-gray-900"
                  placeholder="Enter your full name"
                  data-testid="input-checkout-name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full h-11 px-3 border border-gray-200 rounded-lg text-gray-900"
                  placeholder="10-digit mobile number"
                  data-testid="input-checkout-phone"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full h-11 px-3 border border-gray-200 rounded-lg text-gray-900"
                  placeholder="For order updates"
                  data-testid="input-checkout-email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full h-20 px-3 py-2 border border-gray-200 rounded-lg text-gray-900 resize-none"
                  placeholder="House/Flat No., Building, Street"
                  data-testid="input-checkout-address"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full h-11 px-3 border border-gray-200 rounded-lg text-gray-900"
                    placeholder="City"
                    data-testid="input-checkout-city"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full h-11 px-3 border border-gray-200 rounded-lg text-gray-900"
                    placeholder="6-digit"
                    data-testid="input-checkout-pincode"
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-white p-4 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>
            
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Cash on Delivery</p>
                  <p className="text-xs text-gray-500">Pay when you receive</p>
                </div>
              </label>
              
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={formData.paymentMethod === 'upi'}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">UPI / Online Payment</p>
                  <p className="text-xs text-gray-500">GPay, PhonePe, Paytm</p>
                </div>
              </label>
            </div>
          </Card>

          <Card className="bg-white p-4 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({cartProducts.length} items)</span>
                <span className="text-gray-900">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Pro Discount (10%)</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span className={deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span className="text-blue-600">₹{total}</span>
              </div>
            </div>
          </Card>

          <div className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-center gap-2">
            <Shield size={16} className="text-green-600 flex-shrink-0" />
            <p className="text-xs text-green-700">Your order will be packed discreetly with no product info visible</p>
          </div>

          <Button
            onClick={handlePlaceOrder}
            disabled={!isFormValid}
            className="w-full h-12 bg-blue-600 text-white font-semibold disabled:opacity-50"
            data-testid="button-place-order"
          >
            <CreditCard size={18} className="mr-2" />
            Place Order - ₹{total}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLocation('/store')}
            className="p-2 -ml-2 text-gray-500"
            data-testid="button-back-cart"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Your Cart</h1>
            <p className="text-sm text-gray-500">{cartProducts.length} items</p>
          </div>
        </div>
      </div>

      {cartProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <ShoppingBag size={32} className="text-gray-400" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 text-center mb-6">Add products from the store to see them here</p>
          <Button
            onClick={() => setLocation('/store')}
            className="bg-blue-600 text-white"
            data-testid="button-browse-products"
          >
            Browse Products
          </Button>
        </div>
      ) : (
        <>
          <div className="px-4 py-4 space-y-3">
            {cartProducts.map(product => (
              <Card 
                key={product.id}
                className="bg-white p-4 rounded-xl border border-gray-100"
                data-testid={`cart-item-${product.id}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    {product.imageEmoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-1">{product.description}</p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-bold text-gray-900">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    data-testid={`remove-${product.id}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Card>
            ))}
          </div>

          <div className="px-4 mt-2">
            <Card className="bg-white p-4 rounded-xl border border-gray-100">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Pro Member Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className={deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                {subtotal < 499 && (
                  <p className="text-xs text-blue-600">Add ₹{499 - subtotal} more for free delivery!</p>
                )}
                <div className="border-t pt-2 flex justify-between font-semibold text-base">
                  <span>Total</span>
                  <span className="text-blue-600">₹{total}</span>
                </div>
              </div>
            </Card>
          </div>

          <div className="px-4 mt-4">
            <Button
              onClick={() => setShowCheckout(true)}
              className="w-full h-12 bg-blue-600 text-white font-semibold"
              data-testid="button-proceed-checkout"
            >
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
