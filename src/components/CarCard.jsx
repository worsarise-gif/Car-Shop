
import { Fuel, Gauge, Settings, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CarCard = ({ car }) => {
  const { addToCart } = useCart();

  // Helper to format currency
  const formatPHP = (amount) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Visual Vehicle Graphic Header */}
      <div style={{
        height: '180px',
        background: car.imageUrl ? `url(${car.imageUrl}) center/cover no-repeat` : `linear-gradient(135deg, ${car.color1 || '#1F2937'} 0%, ${car.color2 || '#111827'} 100%)`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}>
        {/* Condition Tag */}
        <span 
          className={`badge-condition ${car.condition === 'New' ? 'badge-brand-new' : 'badge-used'}`}
          style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 1 }}
        >
          {car.condition === 'New' ? 'Brand New' : 'Pre-Owned'}
        </span>

        {/* Abstract Abstract Car silhouette / SVG icon - Only show if no image */}
        {!car.imageUrl && (
          <div style={{ opacity: 0.25, transform: 'scale(1.8)' }}>
            <Shield size={64} color="var(--text-main)" />
          </div>
        )}

        {/* Visual Title in graphic */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          right: '12px',
          backgroundColor: 'rgba(11, 15, 25, 0.65)',
          padding: '0.25rem 0.75rem',
          borderRadius: '4px',
          fontSize: '0.8rem',
          fontWeight: '600',
          backdropFilter: 'blur(4px)',
          zIndex: 1
        }}>
          {car.year} Model
        </div>
      </div>

      {/* Body Info */}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ marginBottom: '1rem' }}>
          <span style={{
            fontSize: '0.8rem',
            color: 'var(--accent-color)',
            textTransform: 'uppercase',
            fontWeight: '700',
            letterSpacing: '0.05em'
          }}>
            {car.make}
          </span>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            margin: '0.25rem 0 0.5rem 0',
            lineHeight: '1.2'
          }}>
            {car.model}
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {car.trim}
          </p>
        </div>

        {/* Price Display */}
        <div style={{
          fontSize: '1.5rem',
          fontWeight: '800',
          color: 'var(--text-main)',
          marginBottom: '1.25rem'
        }}>
          {formatPHP(car.price)}
        </div>

        {/* Key Specification Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.75rem',
          padding: '0.75rem 0',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Settings size={16} />
            <span>{car.specs.transmission}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Fuel size={16} />
            <span>{car.specs.fuel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Gauge size={16} />
            <span>{car.specs.engine || '2.0L'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Shield size={16} />
            <span>{car.specs.warranty || '3 Yr Warranty'}</span>
          </div>
        </div>

        {/* Cart button */}
        <button 
          onClick={() => addToCart(car)}
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CarCard;
