import React, { useState, useMemo } from 'react';
import ProductGrid from './components/ProductGrid';
import Invoice from './components/Invoice';
import { Search, ShoppingCart } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'Premium Coffee Beans', price: 24.50, stock: 15, category: 'Beverages' },
  { id: 2, name: 'Organic Green Tea', price: 12.00, stock: 42, category: 'Beverages' },
  { id: 3, name: 'Artisan Sourdough', price: 8.50, stock: 8, category: 'Bakery' },
  { id: 4, name: 'Italian Olive Oil', price: 32.00, stock: 20, category: 'Pantry' },
  { id: 5, name: 'Dark Chocolate 70%', price: 5.50, stock: 55, category: 'Confectionery' },
  { id: 6, name: 'Honey Roasted Almonds', price: 14.25, stock: 12, category: 'Snacks' },
  { id: 7, name: 'Whole Grain Pasta', price: 4.75, stock: 30, category: 'Pantry' },
  { id: 8, name: 'Sea Salt Crackers', price: 6.90, stock: 25, category: 'Snacks' },
];

function App() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  return (
    <div className="pos-container">
      {/* Left Panel: Product Grid */}
      <div className="product-section glass" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', background: 'var(--bg-dark)' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="neon-text" style={{ fontSize: '24px', fontWeight: 'bold' }}>NEO POS</h1>
          <div className="search-container glass neon-border" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '8px 16px', 
            borderRadius: '12px',
            width: '300px'
          }}>
            <Search size={18} color="var(--text-dim)" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'white', 
                marginLeft: '10px', 
                outline: 'none',
                width: '100%' 
              }}
            />
          </div>
        </header>

        <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
      </div>

      {/* Right Panel: Invoice/Cart */}
      <Invoice 
        cart={cart} 
        onRemove={removeFromCart} 
        onUpdateQuantity={updateQuantity} 
      />
    </div>
  );
}

export default App;
