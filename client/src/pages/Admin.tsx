import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Plus, Trash2, Edit, Package, ArrowLeft, Save, X, ShieldCheck, Image } from 'lucide-react';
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
  isActive: boolean;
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
    isActive: true,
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
    isActive: true,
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
    isActive: true,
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
    isActive: true,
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
    isActive: true,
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
    isActive: true,
  },
];

const EMOJI_OPTIONS = ['💊', '🧪', '🌿', '💎', '🎯', '💨', '☀️', '🐟', '🏋️', '💪', '🧘', '🍃', '🔋', '⚡', '❤️', '🔥'];

export default function Admin() {
  const [, setLocation] = useLocation();
  const { user, isSubscribed } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  
  const isAdmin = true;
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    imageEmoji: '💊',
    category: 'supplement' as 'supplement' | 'device' | 'accessory',
    forCondition: 'both' as 'ED' | 'PE' | 'both',
    bestseller: false,
  });

  useEffect(() => {
    const savedProducts = localStorage.getItem('primemen_admin_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(DEFAULT_PRODUCTS);
      localStorage.setItem('primemen_admin_products', JSON.stringify(DEFAULT_PRODUCTS));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('primemen_admin_products', JSON.stringify(newProducts));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      imageEmoji: '💊',
      category: 'supplement',
      forCondition: 'both',
      bestseller: false,
    });
  };

  const handleAddProduct = () => {
    if (!formData.name || !formData.description || !formData.price) return;

    const newProduct: Product = {
      id: 'product-' + Date.now(),
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      originalPrice: formData.originalPrice ? parseInt(formData.originalPrice) : undefined,
      rating: 4.5,
      reviews: 0,
      imageEmoji: formData.imageEmoji,
      category: formData.category,
      forCondition: formData.forCondition,
      bestseller: formData.bestseller,
      isActive: true,
    };

    saveProducts([...products, newProduct]);
    setShowAddModal(false);
    resetForm();
  };

  const handleEditProduct = () => {
    if (!editingProduct || !formData.name || !formData.description || !formData.price) return;

    const updatedProducts = products.map(p => {
      if (p.id === editingProduct.id) {
        return {
          ...p,
          name: formData.name,
          description: formData.description,
          price: parseInt(formData.price),
          originalPrice: formData.originalPrice ? parseInt(formData.originalPrice) : undefined,
          imageEmoji: formData.imageEmoji,
          category: formData.category,
          forCondition: formData.forCondition,
          bestseller: formData.bestseller,
        };
      }
      return p;
    });

    saveProducts(updatedProducts);
    setEditingProduct(null);
    resetForm();
  };

  const handleDeleteProduct = (productId: string) => {
    const updatedProducts = products.filter(p => p.id !== productId);
    saveProducts(updatedProducts);
    setShowDeleteConfirm(null);
  };

  const openEditModal = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      imageEmoji: product.imageEmoji,
      category: product.category,
      forCondition: product.forCondition,
      bestseller: product.bestseller || false,
    });
    setEditingProduct(product);
  };

  const toggleProductActive = (productId: string) => {
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return { ...p, isActive: !p.isActive };
      }
      return p;
    });
    saveProducts(updatedProducts);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-white px-5 pt-6 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setLocation('/settings')}
            className="p-2 -ml-2 hover:bg-white/10 rounded-lg transition-colors"
            data-testid="button-back-admin"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck size={24} />
              Admin Dashboard
            </h1>
            <p className="text-slate-300 text-sm">Manage products and inventory</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <Card className="bg-white/10 backdrop-blur border-0 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{products.length}</p>
            <p className="text-xs text-slate-300">Total Products</p>
          </Card>
          <Card className="bg-white/10 backdrop-blur border-0 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{products.filter(p => p.isActive).length}</p>
            <p className="text-xs text-slate-300">Active</p>
          </Card>
          <Card className="bg-white/10 backdrop-blur border-0 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{products.filter(p => p.bestseller).length}</p>
            <p className="text-xs text-slate-300">Bestsellers</p>
          </Card>
        </div>
      </div>

      {/* Add Product Button */}
      <div className="px-4 -mt-4">
        <Button
          onClick={() => { resetForm(); setShowAddModal(true); }}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl h-12 font-semibold shadow-lg"
          data-testid="button-add-product"
        >
          <Plus size={20} className="mr-2" />
          Add New Product
        </Button>
      </div>

      {/* Products List */}
      <div className="px-4 mt-6 space-y-3">
        <h2 className="font-bold text-gray-900">Products ({products.length})</h2>
        
        {products.map(product => (
          <Card 
            key={product.id}
            className={`bg-white rounded-2xl p-4 shadow-sm border-0 ${!product.isActive ? 'opacity-60' : ''}`}
            data-testid={`product-card-${product.id}`}
          >
            <div className="flex items-start gap-3">
              <div className="text-4xl">{product.imageEmoji}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                  {product.bestseller && (
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full">Best</span>
                  )}
                  {!product.isActive && (
                    <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full">Hidden</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-bold text-blue-600">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
                  )}
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    product.category === 'supplement' ? 'bg-green-100 text-green-700' :
                    product.category === 'device' ? 'bg-purple-100 text-purple-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {product.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => openEditModal(product)}
                className="flex-1 h-9"
                data-testid={`button-edit-${product.id}`}
              >
                <Edit size={14} className="mr-1" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleProductActive(product.id)}
                className="flex-1 h-9"
              >
                {product.isActive ? 'Hide' : 'Show'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowDeleteConfirm(product.id)}
                className="h-9 text-red-600 border-red-200 hover:bg-red-50"
                data-testid={`button-delete-${product.id}`}
              >
                <Trash2 size={14} />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingProduct) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <Card className="bg-white w-full rounded-t-3xl p-5 max-h-[90vh] overflow-y-auto border-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => { setShowAddModal(false); setEditingProduct(null); resetForm(); }}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Emoji Picker */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Icon</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJI_OPTIONS.map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => setFormData({ ...formData, imageEmoji: emoji })}
                      className={`w-10 h-10 text-xl rounded-lg border-2 transition-colors ${
                        formData.imageEmoji === emoji
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Premium Zinc Complex"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  data-testid="input-product-name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief product description..."
                  rows={2}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  data-testid="input-product-description"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="599"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    data-testid="input-product-price"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Original Price</label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    placeholder="799 (optional)"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="supplement">Supplement</option>
                    <option value="device">Device</option>
                    <option value="accessory">Accessory</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">For Condition</label>
                  <select
                    value={formData.forCondition}
                    onChange={(e) => setFormData({ ...formData, forCondition: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="both">Both ED & PE</option>
                    <option value="ED">ED Only</option>
                    <option value="PE">PE Only</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.bestseller}
                  onChange={(e) => setFormData({ ...formData, bestseller: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="font-medium text-gray-700">Mark as Bestseller</span>
              </label>

              <Button
                onClick={editingProduct ? handleEditProduct : handleAddProduct}
                disabled={!formData.name || !formData.description || !formData.price}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white h-12 rounded-xl font-semibold"
                data-testid="button-save-product"
              >
                <Save size={18} className="mr-2" />
                {editingProduct ? 'Save Changes' : 'Add Product'}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="bg-white rounded-2xl p-6 max-w-sm w-full text-center border-0 shadow-xl">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 size={32} className="text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Product?</h2>
            <p className="text-gray-500 mb-6">
              This action cannot be undone. The product will be permanently removed.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-11"
                onClick={() => setShowDeleteConfirm(null)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 h-11 bg-red-600 hover:bg-red-700 text-white"
                onClick={() => handleDeleteProduct(showDeleteConfirm)}
                data-testid="button-confirm-delete"
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
