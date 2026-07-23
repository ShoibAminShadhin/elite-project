import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategorySection } from './components/CategorySection';
import { ProductCard } from './components/ProductCard';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AiTechAssistantModal } from './components/AiTechAssistantModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { Product, ProductVariant, CartItem, Order, FilterState, User } from './types';
import { Sparkles, Flame, ShieldCheck, RefreshCw, Zap } from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  // User Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('elite_tech_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('elite_tech_user', JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('elite_tech_user');
    } catch (e) {
      console.error(e);
    }
  };

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Filter State
  const [filterState, setFilterState] = useState<FilterState>({
    category: 'all',
    brand: 'All Brands',
    searchQuery: '',
    minPrice: 0,
    maxPrice: 500000,
    warrantyType: 'All',
    sortBy: 'featured',
    onlyFlashDeals: false,
    onlyInStock: false,
  });

  // Modal States
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  // Fetch Products from Backend Express API
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const queryParams = new URLSearchParams();
      if (filterState.category !== 'all') queryParams.append('category', filterState.category);
      if (filterState.brand !== 'All Brands') queryParams.append('brand', filterState.brand);
      if (filterState.searchQuery) queryParams.append('q', filterState.searchQuery);
      if (filterState.sortBy) queryParams.append('sort', filterState.sortBy);
      if (filterState.onlyFlashDeals) queryParams.append('flashDeal', 'true');

      const res = await fetch(`/api/products?${queryParams.toString()}`);
      const data = await res.json();

      if (data.success && data.products) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  // Fetch Brands list
  useEffect(() => {
    fetch('/api/brands')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.brands) {
          setBrands(data.brands);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filterState.category, filterState.brand, filterState.searchQuery, filterState.sortBy, filterState.onlyFlashDeals]);

  // Cart Operations
  const handleAddToCart = (product: Product, variant: ProductVariant, buyNow = false) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        i => i.product.id === product.id && i.selectedVariant.id === variant.id
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, selectedVariant: variant, quantity: 1 }];
      }
    });

    if (buyNow) {
      setCartDrawerOpen(false);
      setCheckoutModalOpen(true);
    }
  };

  const handleUpdateCartQuantity = (productId: string, variantId: string, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId && item.selectedVariant.id === variantId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (productId: string, variantId: string) => {
    setCartItems(prev =>
      prev.filter(item => !(item.product.id === productId && item.selectedVariant.id === variantId))
    );
  };

  const handleOrderPlaced = (order: Order) => {
    setCartItems([]);
    setConfirmedOrder(order);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={0}
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenTracking={() => setTrackingModalOpen(true)}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
        searchQuery={filterState.searchQuery}
        onSearchChange={(q) => setFilterState(prev => ({ ...prev, searchQuery: q }))}
        selectedCategory={filterState.category}
        onSelectCategory={(cat) => setFilterState(prev => ({ ...prev, category: cat }))}
        products={products}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Hero Promotional Banner */}
      <HeroBanner
        featuredProducts={products}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Categories & Brand Filter Section */}
      <CategorySection
        filterState={filterState}
        onFilterChange={(updated) => setFilterState(prev => ({ ...prev, ...updated }))}
        brands={brands}
      />

      {/* Main Product Catalog Display */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Gallery Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 font-sans flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              {filterState.category === 'all' ? 'Featured Tech Inventory' : `${filterState.category.toUpperCase()} Collection`}
            </h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              {products.length} Authentic Devices Available • Official Warranty Included
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-500">Showing:</span>
            <span className="bg-white border border-gray-200 text-blue-600 px-3 py-1 rounded-full font-bold shadow-sm">
              {filterState.brand === 'All Brands' ? 'All Brands' : filterState.brand}
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-4 h-80 animate-pulse flex flex-col justify-between shadow-sm">
                <div className="w-full h-40 bg-gray-100 rounded-xl" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-gray-200 my-8 space-y-4 shadow-sm">
            <div className="text-blue-600 text-lg font-bold">No gadgets matched your search filter</div>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Try adjusting your category or brand selection, or reset filters to browse all gadgets.
            </p>
            <button
              onClick={() => setFilterState({
                category: 'all',
                brand: 'All Brands',
                searchQuery: '',
                minPrice: 0,
                maxPrice: 500000,
                warrantyType: 'All',
                sortBy: 'featured',
                onlyFlashDeals: false,
                onlyInStock: false,
              })}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full text-xs shadow-sm transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
                onAddToCart={(p, v) => handleAddToCart(p, v, false)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer
        onOpenTracking={() => setTrackingModalOpen(true)}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={(discount) => {
          setAppliedDiscount(discount);
          setCheckoutModalOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        cartItems={cartItems}
        appliedDiscount={appliedDiscount}
        onOrderPlaced={handleOrderPlaced}
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <OrderConfirmationModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onOpenTracking={() => setTrackingModalOpen(true)}
      />

      <OrderTrackingModal
        isOpen={trackingModalOpen}
        onClose={() => setTrackingModalOpen(false)}
      />

      <AiTechAssistantModal
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        contextProduct={quickViewProduct}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        currentUser={currentUser}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
        onOpenTrackingWithCode={(code) => {
          setTrackingModalOpen(true);
        }}
      />

    </div>
  );
}
