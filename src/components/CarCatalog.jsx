import { useState } from 'react';
import { Search } from 'lucide-react';
import CarCard from './CarCard';

const MOCK_CARS = [
  {
    id: 'toyota-fortuner-2026',
    make: 'Toyota',
    model: 'Fortuner 2.4 V Diesel 4x2 AT',
    trim: 'Mid-Size SUV with leather seats & premium audio',
    price: 1980000,
    condition: 'New',
    year: 2026,
    color1: '#EF4444',
    color2: '#991B1B',
    imageUrl: 'https://loremflickr.com/600/400/car,toyota,fortuner/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Diesel',
      engine: '2.4L Engine',
      warranty: '3 Year Warranty'
    }
  },
  {
    id: 'mitsubishi-montero-2026',
    make: 'Mitsubishi',
    model: 'Montero Sport GT 4x2 AT',
    trim: 'Premium SUV with comprehensive active safety suite',
    price: 2450000,
    condition: 'New',
    year: 2026,
    color1: '#3B82F6',
    color2: '#1D4ED8',
    imageUrl: 'https://loremflickr.com/600/400/car,mitsubishi,montero/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Diesel',
      engine: '2.4L MIVEC',
      warranty: '5 Year Warranty'
    }
  },
  {
    id: 'honda-civic-2025',
    make: 'Honda',
    model: 'Civic 1.5 RS Turbo CVT',
    trim: 'Sporty compact sedan with Honda SENSING suite',
    price: 1780000,
    condition: 'Used',
    year: 2025,
    color1: '#10B981',
    color2: '#065F46',
    imageUrl: 'https://loremflickr.com/600/400/car,honda,civic/all',
    specs: {
      transmission: 'CVT Auto',
      fuel: 'Gasoline',
      engine: '1.5L Turbo',
      warranty: 'Dealer Inspected'
    }
  },
  {
    id: 'toyota-wigo-2026',
    make: 'Toyota',
    model: 'Wigo 1.0 G AT',
    trim: 'Superb fuel efficiency economy urban hatchback',
    price: 729000,
    condition: 'New',
    year: 2026,
    color1: '#F59E0B',
    color2: '#D97706',
    imageUrl: 'https://loremflickr.com/600/400/car,toyota,wigo/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Gasoline',
      engine: '1.0L Engine',
      warranty: '3 Year Warranty'
    }
  },
  {
    id: 'hyundai-staria-2026',
    make: 'Hyundai',
    model: 'Staria Premium 7-Seater',
    trim: 'High-end VIP people mover with captain seats',
    price: 3230000,
    condition: 'New',
    year: 2026,
    color1: '#8B5CF6',
    color2: '#5B21B6',
    imageUrl: 'https://loremflickr.com/600/400/car,hyundai,staria/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Diesel',
      engine: '2.2L Engine',
      warranty: '5 Year Warranty'
    }
  },
  {
    id: 'ford-mustang-2024',
    make: 'Ford',
    model: 'Mustang Fastback 5.0 V8 GT',
    trim: 'High-performance American muscle coupe',
    price: 3999000,
    condition: 'Used',
    year: 2024,
    color1: '#EC4899',
    color2: '#BE185D',
    imageUrl: 'https://loremflickr.com/600/400/car,ford,mustang/all',
    specs: {
      transmission: '10-Speed AT',
      fuel: 'Gasoline',
      engine: '5.0L Coyote V8',
      warranty: 'Performance Checked'
    }
  },
  {
    id: 'nissan-navara-2025',
    make: 'Nissan',
    model: 'Navara PRO-4X 4x4 AT',
    trim: 'Tough and smart pickup truck',
    price: 1850000,
    condition: 'New',
    year: 2025,
    color1: '#4B5563',
    color2: '#1F2937',
    imageUrl: 'https://loremflickr.com/600/400/car,nissan,navara/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Diesel',
      engine: '2.5L Turbo',
      warranty: '5 Year Warranty'
    }
  },
  {
    id: 'honda-crv-2024',
    make: 'Honda',
    model: 'CR-V 1.5 V Turbo CVT',
    trim: 'Spacious and comfortable family SUV',
    price: 2150000,
    condition: 'Used',
    year: 2024,
    color1: '#6B7280',
    color2: '#374151',
    imageUrl: 'https://loremflickr.com/600/400/car,honda,crv/all',
    specs: {
      transmission: 'CVT Auto',
      fuel: 'Gasoline',
      engine: '1.5L VTEC Turbo',
      warranty: 'Dealer Inspected'
    }
  },
  {
    id: 'suzuki-ertiga-2026',
    make: 'Suzuki',
    model: 'Ertiga Hybrid GLX AT',
    trim: 'Efficient and practical 7-seater MPV',
    price: 1150000,
    condition: 'New',
    year: 2026,
    color1: '#A1A1AA',
    color2: '#52525B',
    imageUrl: 'https://loremflickr.com/600/400/car,suzuki,ertiga/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Hybrid',
      engine: '1.5L Hybrid',
      warranty: '3 Year Warranty'
    }
  },
  {
    id: 'kia-stonic-2025',
    make: 'Kia',
    model: 'Stonic EX AT',
    trim: 'Stylish and compact crossover',
    price: 990000,
    condition: 'New',
    year: 2025,
    color1: '#EAB308',
    color2: '#A16207',
    imageUrl: 'https://loremflickr.com/600/400/car,kia,stonic/all',
    specs: {
      transmission: 'Automatic',
      fuel: 'Gasoline',
      engine: '1.4L Engine',
      warranty: '5 Year Warranty'
    }
  }
];

const CarCatalog = () => {
  const [search, setSearch] = useState('');
  const [condition, setCondition] = useState('All');
  const [priceTier, setPriceTier] = useState('All');

  // Filtering Logic
  const filteredCars = MOCK_CARS.filter((car) => {
    const matchesSearch = 
      car.make.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase()) ||
      car.trim.toLowerCase().includes(search.toLowerCase());

    const matchesCondition = 
      condition === 'All' || car.condition === condition;

    let matchesPrice = true;
    if (priceTier === 'Economy') {
      matchesPrice = car.price < 1000000;
    } else if (priceTier === 'Mid-Range') {
      matchesPrice = car.price >= 1000000 && car.price <= 3000000;
    } else if (priceTier === 'VIP') {
      matchesPrice = car.price > 3000000;
    }

    return matchesSearch && matchesCondition && matchesPrice;
  });

  return (
    <section id="inventory" style={{ padding: '120px 0 80px 0' }}>
      <div className="container">
        {/* Title */}
        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
            Explore Our Inventory
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Find the vehicle that matches your lifestyle and BANT profile
          </p>
        </div>

        {/* Filter Bar */}
        <div style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          padding: '1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          {/* Search Box */}
          <div style={{
            position: 'relative',
            flex: '1 1 300px',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '12px' }} />
            <input 
              type="text"
              placeholder="Search by make, model, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                color: 'var(--text-main)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'var(--transition-smooth)'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--text-muted)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>

          {/* Condition Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              style={{
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem 1.5rem',
                color: 'var(--text-main)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Conditions</option>
              <option value="New">Brand New</option>
              <option value="Used">Pre-Owned</option>
            </select>
          </div>

          {/* Price Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <select
              value={priceTier}
              onChange={(e) => setPriceTier(e.target.value)}
              style={{
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem 1.5rem',
                color: 'var(--text-main)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Prices</option>
              <option value="Economy">Economy (Under ₱1.0M)</option>
              <option value="Mid-Range">Mid-Range (₱1.0M - ₱3.0M)</option>
              <option value="VIP">VIP Premium (₱3.0M+)</option>
            </select>
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid-catalog">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '4rem 1.5rem',
            border: '1px dashed var(--border-color)',
            borderRadius: '12px',
            color: 'var(--text-muted)'
          }}>
            <p style={{ fontSize: '1.2rem', fontWeight: '500' }}>No vehicles match your filters.</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Try clearing your search query or choosing another range.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CarCatalog;
