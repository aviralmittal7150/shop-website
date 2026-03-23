import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  BookOpen, 
  Backpack, 
  Footprints, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook, 
  ChevronRight 
} from 'lucide-react';

function App() {
  const categories = [
    {
      title: "School Uniforms",
      description: "Premium quality fabrics for all major schools in the region.",
      icon: <ShoppingBag size={24} />,
      badge: "Best Seller"
    },
    {
      title: "Stationery",
      description: "Everything from notebooks to specialized art materials.",
      icon: <BookOpen size={24} />
    },
    {
      title: "School Bags",
      description: "Durable and ergonomic bags for students of all ages.",
      icon: <Backpack size={24} />
    },
    {
      title: "Footwear",
      description: "Comfortable and sturdy shoes for daily school wear.",
      icon: <Footprints size={24} />
    }
  ];

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar container">
        <div className="logo">DYNAMIC COLLECTION</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <button className="premium-btn">Call Us</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <span className="badge">Quality You Can Trust</span>
            <h1>Premium School Wear & Materials</h1>
            <p>Welcome to Dynamic Collection. We provide high-quality school uniforms and essential student materials to ensure every student is prepared for success.</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="premium-btn">View Collection</button>
              <button className="premium-btn" style={{ background: 'transparent', color: 'var(--primary)' }}>Learn More</button>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{
            position: 'absolute',
            right: '-10%',
            top: '10%',
            width: '600px',
            height: '600px',
            background: 'rgba(212, 175, 55, 0.1)',
            borderRadius: '50%',
            zIndex: 1
          }}
        />
      </section>

      {/* Categories Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-title">
            <span className="badge">Our Expertise</span>
            <h2>Complete Student Essentials</h2>
          </div>
          
          <div className="grid">
            {categories.map((cat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="card"
              >
                <div className="card-icon">
                  {cat.icon}
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}>
                  Explore <ChevronRight size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section container">
        <div style={{ 
          background: 'var(--primary)', 
          color: 'white', 
          padding: '4rem', 
          borderRadius: '40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          <div>
            <h2 style={{ color: 'white', marginBottom: '1rem' }}>Why Dynamic Collection?</h2>
            <p style={{ opacity: 0.8 }}>We understand the importance of durability and comfort in school wear. Our products are sourced from the best manufacturers to ensure long-lasting quality.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</div>
              <span>Premium Quality Fabric</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</div>
              <span>Perfect Fit Guarantee</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</div>
              <span>Affordable Pricing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>DYNAMIC COLLECTION</h3>
              <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>Your one-stop shop for all school essentials. Quality and trust since 2010.</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Facebook size={20} />
                <Instagram size={20} />
              </div>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li>Home</li>
                <li>Uniforms</li>
                <li>Stationery</li>
                <li>Bags</li>
              </ul>
            </div>
            <div>
              <h4>Contact Info</h4>
              <ul className="footer-links">
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Phone size={16} /> +91 98765 43210</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Mail size={16} /> info@dynamiccollection.com</li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><MapPin size={16} /> Main Bazaar, School Road, City</li>
              </ul>
            </div>
          </div>
          <div className="copyright">
            © 2026 Dynamic Collection. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
