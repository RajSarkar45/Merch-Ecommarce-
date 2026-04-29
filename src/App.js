import React, { useState, useEffect } from 'react';
import products from './products';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 700);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
  }, [cartOpen]);

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">MERCH</div>
          <nav className="cat-nav">
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >{cat}</button>
            ))}
          </nav>
          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            <span className="cart-icon">🛍</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-label">New Season</div>
        <h1 className="hero-title">Crafted<br /><em>with intent.</em></h1>
        <p className="hero-sub">Minimal objects for considered living.</p>
      </section>

      {/* PRODUCT GRID */}
      <main className="grid-section">
        <div className="grid">
          {filtered.map(product => (
            <div key={product.id} className={`card ${addedId === product.id ? 'pop' : ''}`}>
              {product.tag && <span className="tag">{product.tag}</span>}
              <div className="card-emoji">{product.emoji}</div>
              <div className="card-body">
                <div className="card-cat">{product.category}</div>
                <div className="card-name">{product.name}</div>
                <div className="card-desc">{product.description}</div>
                <div className="card-footer">
                  <span className="card-price">${product.price.toFixed(2)}</span>
                  <button
                    className={`add-btn ${addedId === product.id ? 'added' : ''}`}
                    onClick={() => addToCart(product)}
                  >
                    {addedId === product.id ? '✓' : '+'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* CART OVERLAY */}
      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)} />}

      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <span className="drawer-title">Your Bag</span>
          <button className="close-btn" onClick={() => setCartOpen(false)}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🛍</div>
            <p>Your bag is empty.</p>
            <button className="keep-btn" onClick={() => setCartOpen(false)}>Keep Shopping</button>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map(item => (
                <li key={item.id} className="cart-item">
                  <div className="ci-emoji">{item.emoji}</div>
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-price">${(item.price * item.qty).toFixed(2)}</div>
                    <div className="ci-controls">
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <div className="cart-total-row">
                <span>Total</span>
                <span className="cart-total">${total.toFixed(2)}</span>
              </div>
              <div className="cart-note">Taxes & shipping calculated at checkout.</div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default App;
