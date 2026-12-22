import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const products = [
  {
    id: 1,
    name: "Caramel Latte",
    price: 180,
    category: "Hot Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 2,
    name: "Cappuccino",
    price: 150,
    category: "Hot Coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600"
  },
  {
    id: 3,
    name: "Iced Mocha",
    price: 210,
    category: "Cold Coffee",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600"
  },
  {
    id: 4,
    name: "Cold Brew",
    price: 190,
    category: "Cold Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 5,
    name: "Chocolate Frappe",
    price: 230,
    category: "Special",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
  },
  {
    id: 6,
    name: "Espresso",
    price: 120,
    category: "Special",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600"
  }
];

function App() {

  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState("All");
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const changeQty = (id, amount) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: item.qty + amount }
          : item
      ).filter(item => item.qty > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  const categories = ["All", "Hot Coffee", "Cold Coffee", "Special"];

  const filteredProducts = products.filter(
    p => filter === "All" || p.category === filter
  );

  return (
    <div className={dark ? "app dark" : "app"}>

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <span>☕</span> BREW<span className="gold">HOUSE</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <div className="nav-actions">
          <button onClick={() => setDark(!dark)} className="icon-btn">
            {dark ? "☀️" : "🌙"}
          </button>
          <button
            className="cart-btn"
            onClick={() => setCartOpen(!cartOpen)}
          >
            🛒 Cart ({cart.reduce((s, i) => s + i.qty, 0)})
          </button>
        </div>
      </nav>

      {/* CART PANEL */}
      {cartOpen && (
        <div className="cart-panel">
          <div className="cart-heading">
            <h2>Your Cart</h2>
            <button onClick={() => setCartOpen(false)}>✕</button>
          </div>

          {cart.length === 0 ? (
            <p>Your coffee cart is empty ☕</p>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <h4>{item.name}</h4>
                    <p>₹{item.price} × {item.qty}</p>
                  </div>
                  <div className="quantity">
                    <button onClick={() => changeQty(item.id, -1)}>−</button>
                    {item.qty}
                    <button onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
              <h3>Total: ₹{total}</h3>
              <button
                className="primary-btn full"
                onClick={() => alert("Thank you! Connect a payment gateway to complete your order.")}
              >
                Checkout
              </button>
            </>
          )}
        </div>
      )}

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">FRESHLY BREWED • MADE WITH LOVE</p>
          <h1>
            Life Begins<br />
            After <span> Coffee.</span>
          </h1>
          <p className="hero-text">
            Discover the perfect cup of coffee, crafted with passion,
            premium beans and a little bit of magic.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="primary-btn">Explore Menu ↗</a>
            <a href="#about" className="secondary-btn">Our Story</a>
          </div>

          <div className="hero-rating">
            ⭐⭐⭐⭐⭐ <span>4.9/5 Customer Rating</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000"
            alt="Freshly brewed coffee"
          />
          <div className="floating-card">
            <span>☕</span>
            <div>
              <strong>100% Arabica</strong>
              <small>Premium Coffee Beans</small>
            </div>
          </div>
          <div className="coffee-bean bean1">✦</div>
          <div className="coffee-bean bean2">✦</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <span>🌱</span>
          <h3>Fresh Beans</h3>
          <p>Carefully selected coffee beans.</p>
        </div>
        <div className="feature">
          <span>☕</span>
          <h3>Expert Brewing</h3>
          <p>Crafted by experienced baristas.</p>
        </div>
        <div className="feature">
          <span>🚀</span>
          <h3>Fast Delivery</h3>
          <p>Your favourite coffee at your door.</p>
        </div>
        <div className="feature">
          <span>❤️</span>
          <h3>Made With Love</h3>
          <p>Every cup has a special touch.</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
            alt="Coffee shop interior"
          />
        </div>

        <div className="about-content">
          <p className="eyebrow">OUR STORY</p>
          <h2>More Than Coffee.<br /><span>It's An Experience.</span></h2>
          <p>
            Welcome to Brewhouse, where every coffee tells a story.
            We believe coffee is not just a drink; it's a moment of
            happiness, comfort and connection.
          </p>
          <p>
            From carefully sourced beans to expertly crafted drinks,
            we bring you the best coffee experience.
          </p>
          <a href="#contact" className="primary-btn">Discover More ↗</a>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <p className="eyebrow">OUR SPECIALITIES</p>
          <h2>Explore Our <span>Menu</span></h2>
          <p>Find your favourite coffee and make your day better.</p>
        </div>

        <div className="filters">
          {categories.map(category => (
            <button
              key={category}
              className={filter === category ? "active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">Popular</span>
              </div>

              <div className="product-info">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <div className="product-bottom">
                  <strong>₹{product.price}</strong>
                  <button onClick={() => addToCart(product)}>
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL BANNER */}
      <section className="special-banner">
        <div>
          <p className="eyebrow">COFFEE LOVERS SPECIAL</p>
          <h2>Good Coffee.<br />Good Mood. Good Day.</h2>
          <p>Enjoy your favourite coffee with a special treat.</p>
          <a href="#menu" className="light-btn">Order Your Coffee ↗</a>
        </div>
        <div className="banner-icon">☕</div>
      </section>

      {/* REVIEWS */}
      <section className="reviews section" id="reviews">
        <div className="section-heading">
          <p className="eyebrow">CUSTOMER LOVE</p>
          <h2>What People <span>Say</span></h2>
        </div>

        <div className="review-grid">
          {[
            ["Rahul", "Amazing coffee and beautiful ambience. My favourite place!", "⭐⭐⭐⭐⭐"],
            ["Priya", "The caramel latte is absolutely delicious. Highly recommended!", "⭐⭐⭐⭐⭐"],
            ["Arun", "Great service, fresh coffee and friendly staff.", "⭐⭐⭐⭐⭐"]
          ].map((review, i) => (
            <div className="review-card" key={i}>
              <div className="stars">{review[2]}</div>
              <p>"{review[1]}"</p>
              <h3>{review[0]}</h3>
              <small>Verified Customer</small>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter" id="contact">
        <p className="eyebrow">STAY CONNECTED</p>
        <h2>Get The Latest <span>Coffee Updates</span></h2>
        <p>Subscribe for special offers, new flavours and coffee news.</p>

        <form onSubmit={e => {
          e.preventDefault();
          setSubscribed(true);
        }}>
          <input type="email" placeholder="Enter your email address" required />
          <button className="primary-btn">Subscribe ↗</button>
        </form>
        {subscribed && <p className="success">Thank you for subscribing! ☕</p>}
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-grid">
          <div>
            <h2 className="logo">☕ BREW<span className="gold">HOUSE</span></h2>
            <p>Brewing happiness, one cup at a time.</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#menu">Our Menu</a>
          </div>

          <div>
            <h3>Opening Hours</h3>
            <p>Monday – Friday: 8 AM – 10 PM</p>
            <p>Saturday – Sunday: 9 AM – 11 PM</p>
          </div>

          <div>
            <h3>Follow Us</h3>
            <p>Instagram · Facebook · Pinterest</p>
            <p>hello@brewhouse.com</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 Brewhouse Coffee. All Rights Reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
