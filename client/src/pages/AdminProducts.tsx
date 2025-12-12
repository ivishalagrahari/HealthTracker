import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Plus, Trash2, Edit2, Save, X, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useApp } from '@/lib/app-context';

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

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
  name: '',
  description: '',
  price: 0,
  originalPrice: undefined,
  rating: 4.5,
  reviews: 0,
  imageEmoji: '📦',
  category: 'supplement',
  forCondition: 'both',
  bestseller: false,
};

export default function AdminProducts() {
  const [, setLocation] = useLocation();
  const { user } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>(EMPTY_PRODUCT);

  const isAdmin = localStorage.getItem('primemen_is_admin') === 'true';

  useEffect(() => {
    if (!isAdmin) {
      setLocation('/store');
      return;
    }
    
    const savedProducts = localStorage.getItem('primemen_store_products');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch {
        setProducts([]);
      }
    }
  }, [isAdmin, setLocation]);

  const saveProducts = (updatedProducts: Product[]) => {
    localStorage.setItem('primemen_store_products', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.description || newProduct.price <= 0) {
      alert('Please fill in all required fields');
      return;
    }
    
    const product: Product = {
      ...newProduct,
      id: `product-${Date.now()}`,
    };
    
    saveProducts([...products, product]);
    setNewProduct(EMPTY_PRODUCT);
    setShowAddForm(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      saveProducts(products.filter(p => p.id !== id));
    }
  };

  const handleUpdateProduct = (id: string, updates: Partial<Product>) => {
    saveProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLocation('/store')}
            className="p-2 -ml-2 text-gray-500"
            data-testid="button-back"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Manage Products</h1>
            <p className="text-sm text-gray-500">Add, edit, or remove store products</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <Button
          onClick={() => setShowAddForm(true)}
          className="w-full bg-blue-600 text-white"
          data-testid="button-add-product"
        >
          <Plus size={18} className="mr-2" />
          Add New Product
        </Button>
      </div>

      {showAddForm && (
        <div className="px-4 mb-4">
          <Card className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">New Product</h3>
              <button onClick={() => setShowAddForm(false)} className="text-gray-400">
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900"
                  placeholder="e.g., Premium Zinc Complex"
                  data-testid="input-product-name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full h-20 px-3 py-2 border border-gray-200 rounded-lg text-gray-900 resize-none"
                  placeholder="Product description..."
                  data-testid="input-product-description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    value={newProduct.price || ''}
                    onChange={(e) => setNewProduct({ ...newProduct, price: parseInt(e.target.value) || 0 })}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900"
                    placeholder="599"
                    data-testid="input-product-price"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Original Price</label>
                  <input
                    type="number"
                    value={newProduct.originalPrice || ''}
                    onChange={(e) => setNewProduct({ ...newProduct, originalPrice: parseInt(e.target.value) || undefined })}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900"
                    placeholder="799"
                    data-testid="input-product-original-price"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Emoji Icon</label>
                  <input
                    type="text"
                    value={newProduct.imageEmoji}
                    onChange={(e) => setNewProduct({ ...newProduct, imageEmoji: e.target.value })}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900 text-center text-2xl"
                    placeholder="📦"
                    data-testid="input-product-emoji"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900"
                    data-testid="select-product-category"
                  >
                    <option value="supplement">Supplement</option>
                    <option value="device">Device</option>
                    <option value="accessory">Accessory</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">For Condition</label>
                  <select
                    value={newProduct.forCondition}
                    onChange={(e) => setNewProduct({ ...newProduct, forCondition: e.target.value as any })}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900"
                    data-testid="select-product-condition"
                  >
                    <option value="both">Both ED & PE</option>
                    <option value="ED">ED Only</option>
                    <option value="PE">PE Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={newProduct.rating}
                    onChange={(e) => setNewProduct({ ...newProduct, rating: parseFloat(e.target.value) || 4.5 })}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-gray-900"
                    data-testid="input-product-rating"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProduct.bestseller}
                    onChange={(e) => setNewProduct({ ...newProduct, bestseller: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300"
                    data-testid="checkbox-bestseller"
                  />
                  <span className="text-sm text-gray-700">Mark as Bestseller</span>
                </label>
              </div>
              
              <Button
                onClick={handleAddProduct}
                className="w-full bg-green-600 text-white"
                data-testid="button-save-product"
              >
                <Save size={16} className="mr-2" />
                Save Product
              </Button>
            </div>
          </Card>
        </div>
      )}

      <div className="px-4 space-y-3">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <Package size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No products yet. Add your first product above.</p>
          </div>
        ) : (
          products.map(product => (
            <Card 
              key={product.id} 
              className="bg-white border border-gray-100 rounded-xl p-4"
              data-testid={`admin-product-${product.id}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {product.imageEmoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {product.bestseller && (
                        <span className="inline-block px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-semibold rounded-full mb-1">
                          BESTSELLER
                        </span>
                      )}
                      <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                      <p className="text-xs text-gray-500 line-clamp-1">{product.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-gray-900">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {product.category}
                      </span>
                      <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {product.forCondition}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteProduct(product.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  data-testid={`delete-${product.id}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </Card>
          ))
        )}
      </div>

      <div className="px-4 mt-6">
        <Card className="bg-amber-50 border border-amber-100 rounded-xl p-4">
          <p className="text-sm text-amber-800">
            <strong>Tip:</strong> Products are stored locally. To make an account admin, set{' '}
            <code className="bg-amber-100 px-1 rounded">primemen_is_admin</code> to "true" in localStorage.
          </p>
        </Card>
      </div>
    </div>
  );
}
