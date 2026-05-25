import React from 'react';
import { ShoppingBag, Car } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = ({ onCartToggle }) => {
  const { cartCount } = useCart();

  return (
    <header className="glass-header">
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '70px'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
          <Car size={32} color="var(--accent-color)" />
          <span style={{
            fontSize: '1.5rem',
            fontWeight: '800',
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}>
            LeadIQ <span style={{ color: 'var(--accent-color)' }}>Motors</span>
          </span>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#inventory" style={{
            color: 'var(--text-main)',
            textDecoration: 'none',
            fontWeight: '500',
            fontSize: '0.95rem',
            transition: 'var(--transition-smooth)'
          }} className="nav-link">
            Inventory
          </a>
          <a href="#financing" style={{
            color: 'var(--text-muted)',
            textDecoration: 'none',
            fontWeight: '500',
            fontSize: '0.95rem',
            transition: 'var(--transition-smooth)'
          }} className="nav-link">
            Financing
          </a>
          <a href="#about" style={{
            color: 'var(--text-muted)',
            textDecoration: 'none',
            fontWeight: '500',
            fontSize: '0.95rem',
            transition: 'var(--transition-smooth)'
          }} className="nav-link">
            About
          </a>

          {/* Cart Icon Toggle */}
          <button 
            onClick={onCartToggle}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              padding: '0.5rem',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              transition: 'var(--transition-smooth)'
            }}
            className="btn-secondary"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--accent-color)',
                color: 'var(--text-main)',
                fontSize: '0.7rem',
                fontWeight: '700',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.5)'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
