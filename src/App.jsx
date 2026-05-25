import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CarCatalog from './components/CarCatalog';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { ShieldCheck, Coins, Clock, ArrowRight } from 'lucide-react';

const AppContent = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <>
      {/* Dynamic Header */}
      <Navbar onCartToggle={() => setIsCartOpen(!isCartOpen)} />

      {/* Hero Section */}
      <section style={{
        padding: '160px 0 80px 0',
        background: 'radial-gradient(ellipse at top, rgba(239, 68, 68, 0.08), transparent 60%)',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container">
          <span style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: 'var(--accent-color)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            padding: '0.35rem 1rem',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            fontWeight: '600',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            display: 'inline-block',
            marginBottom: '1.5rem'
          }}>
            Automotive Dealership Philippines
          </span>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '900',
            letterSpacing: '-0.02em',
            lineHeight: '1.1',
            marginBottom: '1rem',
            maxWidth: '800px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Qualify Your Deal in <span style={{ color: 'var(--accent-color)' }}>Real-Time</span>
          </h1>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '1.25rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem auto',
            lineHeight: '1.6'
          }}>
            Select brand-new or inspected pre-owned vehicles, add them to your cart, and qualify instantly with our LeadIQ scoring webhook.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <a href="#inventory" className="btn-primary" style={{ textDecoration: 'none' }}>
              Browse Cars <ArrowRight size={18} />
            </a>
            <a href="#financing" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Financing Tiers
            </a>
          </div>
        </div>
      </section>

      {/* Main Grid Catalog */}
      <CarCatalog />

      {/* Financing & Trust Features Section */}
      <section id="financing" style={{
        padding: '80px 0',
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>
              Fast-Track Deal Execution
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Our sales process is backed by standard lead evaluation frameworks
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem'
          }}>
            {/* Feature 1 */}
            <div style={{
              backgroundColor: 'var(--bg-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <Coins size={36} color="var(--accent-color)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Cash & Bank Alliances</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                We partner with primary local banks in the Philippines to secure low interest rates on car loans, downpayment schemes, and cash terms.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{
              backgroundColor: 'var(--bg-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <ShieldCheck size={36} color="var(--accent-color)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Rigorous Inspection</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Every pre-owned vehicle passes a strict multi-point technical inspection covering engine compression, chassis alignment, and electrical systems.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{
              backgroundColor: 'var(--bg-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <Clock size={36} color="var(--accent-color)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>AI Lead Scoring</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Your submitted BANT criteria is scored instantly by our n8n qualification engine, securing priority scheduling for hot leads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Footer Section */}
      <footer id="about" style={{
        padding: '60px 0 40px 0',
        backgroundColor: 'var(--bg-main)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '2rem',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '2.5rem',
            marginBottom: '2rem'
          }}>
            <div style={{ maxWidth: '300px' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase' }}>
                LeadIQ <span style={{ color: 'var(--accent-color)' }}>Motors</span>
              </span>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem', lineHeight: '1.6' }}>
                Specializing in brand-new and pre-owned economy vehicles in the Philippines. Streamlining lead qualification via automations.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '4rem' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Links</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <li><a href="#inventory" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Inventory</a></li>
                  <li><a href="#financing" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Financing</a></li>
                  <li><a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>About Us</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Contact</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.5' }}>
                  Manila, Philippines<br />
                  inquiry@leadiqmotors.com.ph<br />
                  +63 992 848 0991
                </p>
              </div>
            </div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}>
            <span>© {new Date().getFullYear()} LeadIQ Motors. All rights reserved.</span>
            <span>Integrating with n8n Webhook Endpoint</span>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckoutToggle={() => setIsCheckoutOpen(true)}
      />

      {/* BANT Inquiry Form Modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </>
  );
};

const App = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;
